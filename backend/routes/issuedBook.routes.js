const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
    issueBook,
    returnBook,
    list,
    getById,
    getByStudentId,
    getByStudentName,
    getByBookId,
    getByBookName
} = require('../controllers/issuedBook.controller');

const router = express.Router();

// POST /issuedBook/issue-book
router.post('/issue-book', authMiddleware, issueBook);

// PUT /issuedBook/return-book/:id
router.put('/return-book/:id', authMiddleware, returnBook);

// GET /issuedBook
router.get('/', list);

// GET /issuedBook/:id
router.get('/:id', getById);

// GET /issuedBook/student-id/:studentId
router.get('/student-id/:studentId', getByStudentId);

// GET /issuedBook/student-name/:studentName
router.get('/student-name/:studentName', getByStudentName);

// GET /issuedBook/book-id/:bookId
router.get('/book-id/:bookId', getByBookId);

// GET /issuedBook/book-name/:bookName
router.get('/book-name/:bookName', getByBookName);

module.exports = router;


