const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
    list,
    getById,
    create,
    updateById,
    deleteById
} = require('../controllers/book.controller');

const router = express.Router();

// GET /book
router.get('/', authMiddleware, list);

// GET /book/:id
router.get('/:id', authMiddleware, getById);

// POST /book
router.post('/', authMiddleware, create);

// PUT /book/:id
router.put('/:id', authMiddleware, updateById);

// DELETE /book/:id
router.delete('/:id', authMiddleware, deleteById);

module.exports = router;


