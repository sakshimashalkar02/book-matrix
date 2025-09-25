const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
    register,
    login,
    getByUsername,
    editProfile,
    listStudents
} = require('../controllers/user.controller');

const router = express.Router();

// POST /user/register
router.post('/register', register);

// POST /user/login
router.post('/login', login);

// GET /user/:username
router.get('/:username', authMiddleware, getByUsername);

// PUT /user/edit-profile
router.put('/edit-profile', authMiddleware, editProfile);

// GET /user
router.get('/', listStudents);

module.exports = router;


