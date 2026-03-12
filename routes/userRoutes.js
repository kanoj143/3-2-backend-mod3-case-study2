const express = require('express');
const User = require('../models/User');
const router = express.Router();

// @route   POST /api/users
// @desc    Register a new user (with validation)
router.post('/', async (req, res, next) => {
    try {
        const { username, email, password, age, role } = req.body;

        const newUser = new User({
            username,
            email,
            password,
            age,
            role
        });

        const savedUser = await newUser.save();

        res.status(201).json({
            status: 'success',
            data: {
                user: {
                    id: savedUser._id,
                    username: savedUser.username,
                    email: savedUser.email,
                    age: savedUser.age,
                    role: savedUser.role
                }
            }
        });
    } catch (error) {
        // Pass error to the global error handler
        next(error);
    }
});

// @route   GET /api/users
// @desc    Get all users
router.get('/', async (req, res, next) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json({
            status: 'success',
            results: users.length,
            data: { users }
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
