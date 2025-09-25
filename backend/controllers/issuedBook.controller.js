const IssuedBook = require('../models/IssuedBook');
const Book = require('../models/Book');

const issueBook = async (request, response) => {
    try {
        const { studentId, studentName, bookId, bookName, issuedDate, returnDate } = request.body;

        const book = await Book.findById(bookId);
        if (!book) {
            return response.status(404).json({ message: 'Book not found' });
        }

        if (book.quantity < 1) {
            return response.status(400).json({ message: 'Book is not available' });
        }

        const issuedBook = new IssuedBook({
            studentId,
            studentName,
            bookId,
            bookName,
            issuedDate,
            returnDate,
            status: 'Pending'
        });

        await issuedBook.save();

        book.quantity -= 1;
        await book.save();

        response.status(201).json({ message: 'Book issued successfully', issuedBook });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const returnBook = async (request, response) => {
    try {
        const { id } = request.params;

        const issuedBook = await IssuedBook.findById(id);
        if (!issuedBook) {
            return response.status(404).json({ message: 'Issued book record not found' });
        }

        if (issuedBook.status === 'Returned') {
            return response.status(400).json({ message: 'Book has already been returned' });
        }

        const book = await Book.findById(issuedBook.bookId);
        if (!book) {
            return response.status(404).json({ message: 'Book not found' });
        }

        issuedBook.status = 'Returned';
        await issuedBook.save();

        book.quantity += 1;
        await book.save();

        response.status(200).json({ message: 'Book returned successfully', issuedBook });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const list = async (request, response) => {
    try {
        const issuedBooks = await IssuedBook.find({});
        response.status(200).json(issuedBooks);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getById = async (request, response) => {
    try {
        const issuedBook = await IssuedBook.findById(request.params.id);
        if (!issuedBook) {
            return response.status(404).json({ message: 'Issued book record not found' });
        }
        response.status(200).json(issuedBook);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getByStudentId = async (request, response) => {
    try {
        const issuedBooks = await IssuedBook.find({ studentId: request.params.studentId });
        response.status(200).json(issuedBooks);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getByStudentName = async (request, response) => {
    try {
        const issuedBooks = await IssuedBook.find({ studentName: request.params.studentName });
        response.status(200).json(issuedBooks);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getByBookId = async (request, response) => {
    try {
        const issuedBooks = await IssuedBook.find({ bookId: request.params.bookId });
        response.status(200).json(issuedBooks);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getByBookName = async (request, response) => {
    try {
        const issuedBooks = await IssuedBook.find({ bookName: request.params.bookName });
        response.status(200).json(issuedBooks);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

module.exports = {
    issueBook,
    returnBook,
    list,
    getById,
    getByStudentId,
    getByStudentName,
    getByBookId,
    getByBookName
};


