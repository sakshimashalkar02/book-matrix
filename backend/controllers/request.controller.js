const IssueRequest = require('../models/IssueRequest');
const IssuedBook = require('../models/IssuedBook');
const Book = require('../models/Book');
const User = require('../models/User');

const createRequest = async (req, res) => {
  try {
    const { bookId } = req.body;
    if (!bookId) return res.status(400).json({ message: 'bookId is required' });

    const user = await User.findById(req.user.userId).select('username userType');
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.userType !== 'Student') return res.status(403).json({ message: 'Only students can request books' });

    const book = await Book.findById(bookId).select('name quantity');
    if (!book) return res.status(404).json({ message: 'Book not found' });

    const existingPendingReq = await IssueRequest.findOne({ studentId: req.user.userId, bookId, status: 'Requested' });
    if (existingPendingReq) {
      return res.status(409).json({ message: 'You already requested this book' });
    }

    const existingActiveIssue = await IssuedBook.findOne({ studentId: req.user.userId, bookId, status: { $ne: 'Returned' } });
    if (existingActiveIssue) {
      return res.status(409).json({ message: 'This book is already issued to you' });
    }

    const requestedDate = new Date().toISOString().slice(0, 10);
    const request = new IssueRequest({
      studentId: req.user.userId,
      studentName: user.username,
      bookId,
      bookName: book.name,
      requestedDate,
      status: 'Requested'
    });
    await request.save();
    return res.status(201).json(request);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const listRequests = async (req, res) => {
  try {
    if (req.user.userType === 'Student') {
      const mine = await IssueRequest.find({ studentId: req.user.userId }).sort({ createdAt: -1 });
      return res.status(200).json(mine);
    }
    const all = await IssueRequest.find({}).sort({ createdAt: -1 });
    return res.status(200).json(all);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getRequestById = async (req, res) => {
  try {
    const reqDoc = await IssueRequest.findById(req.params.id);
    if (!reqDoc) return res.status(404).json({ message: 'Request not found' });
    if (req.user.userType === 'Student' && reqDoc.studentId !== req.user.userId) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    return res.status(200).json(reqDoc);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const approveAndIssue = async (req, res) => {
  try {
    if (req.user.userType !== 'Librarian') return res.status(403).json({ message: 'Only librarians can approve' });
    const requestId = req.params.id;
    const reqDoc = await IssueRequest.findById(requestId);
    if (!reqDoc) return res.status(404).json({ message: 'Request not found' });
    if (reqDoc.status !== 'Requested') return res.status(400).json({ message: 'Request is not pending' });

    const book = await Book.findById(reqDoc.bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.quantity < 1) return res.status(400).json({ message: 'Book is not available' });

    const issuedDate = new Date();
    const defaultReturn = new Date(issuedDate);
    defaultReturn.setDate(defaultReturn.getDate() + 14);
    const issuedBook = new IssuedBook({
      studentId: reqDoc.studentId,
      studentName: reqDoc.studentName,
      bookId: reqDoc.bookId,
      bookName: reqDoc.bookName,
      issuedDate: issuedDate.toISOString().slice(0,10),
      returnDate: defaultReturn.toISOString().slice(0,10),
      status: 'Pending'
    });
    await issuedBook.save();

    book.quantity -= 1;
    await book.save();

    reqDoc.status = 'Issued';
    await reqDoc.save();

    return res.status(200).json({ message: 'Request approved and book issued', request: reqDoc, issuedBook });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const rejectRequest = async (req, res) => {
  try {
    if (req.user.userType !== 'Librarian') return res.status(403).json({ message: 'Only librarians can reject' });
    const requestId = req.params.id;
    const reqDoc = await IssueRequest.findById(requestId);
    if (!reqDoc) return res.status(404).json({ message: 'Request not found' });
    if (reqDoc.status !== 'Requested') return res.status(400).json({ message: 'Request is not pending' });
    reqDoc.status = 'Rejected';
    await reqDoc.save();
    return res.status(200).json({ message: 'Request rejected', request: reqDoc });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRequest,
  listRequests,
  getRequestById,
  approveAndIssue,
  rejectRequest
};


