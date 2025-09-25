const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const register = async (request, response) => {
    try {
        const { name, username, email, password, userType } = request.body;

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return response.status(400).json({ message: 'Username already exists' });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return response.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            username,
            email,
            password: hashedPassword,
            userType
        });

        await newUser.save();

        response.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const login = async (request, response) => {
    try {
        const { username, password } = request.body;

        const user = await User.findOne({ username });
        if (!user) {
            return response.status(400).json({ message: 'Invalid Username' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return response.status(400).json({ message: 'Invalid Password' });
        }

        const token = jwt.sign(
            { userId: user._id, username: user.username, userType: user.userType },
            'sakshimashalkar',
            { expiresIn: '2h' }
        );

        response.status(200).json({ token: token });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const getByUsername = async (request, response) => {
    try {
        const user = await User.findOne({ username: request.params.username }).select('-password');
        if (!user) {
            return response.status(404).json({ message: 'User not found' });
        }

        response.status(200).json(user);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

const editProfile = async (req, res) => {
    try {
        const userId = req.user.userId;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            req.body,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const listStudents = async (request, response) => {
    try {
        const students = await User.find({ userType: 'Student' });
        response.status(200).json(students);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

module.exports = {
    register,
    login,
    getByUsername,
    editProfile,
    listStudents
};


