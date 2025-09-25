const Book = require('../models/Book');
const User = require('../models/User');

const list = async (request, response) => {
    try {
        const books = await Book.find({});
        response.status(200).json(books);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getById = async (request, response) => {
    try {
        const book = await Book.findById(request.params.id);
        if (!book) {
            return response.status(404).json({ message: 'Book not found' });
        }
        response.status(200).json(book);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const create = async (request, response) => {
    try {
        const user = await User.findById(request.user.userId);
        if (user.userType === 'Student') {
            return response.status(403).json({ message: 'You are not authorized to access this API' });
        }
        const book = new Book(request.body);
        await book.save();
        response.status(201).json(book);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const updateById = async (request, response) => {
    try {
        const user = await User.findById(request.user.userId);
        if (user.userType === 'Student') {
            return response.status(403).json({ message: 'You are not authorized to access this API' });
        }
        const book = await Book.findByIdAndUpdate(request.params.id, request.body, { new: true });
        if (!book) {
            return response.status(404).json({ message: 'Book not found' });
        }
        response.status(200).json(book);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const deleteById = async (request, response) => {
    try {
        const user = await User.findById(request.user.userId);
        if (user.userType === 'Student') {
            return response.status(403).json({ message: 'You are not authorized to access this API' });
        }
        const book = await Book.findByIdAndDelete(request.params.id);
        if (!book) {
            return response.status(404).json({ message: 'Book not found' });
        }
        response.status(200).json(book);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

module.exports = {
    list,
    getById,
    create,
    updateById,
    deleteById
};


