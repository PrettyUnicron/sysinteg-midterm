const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const userValidator = require('../validators/userValidator');

// Routes
router.post('/users', userValidator.validateUser, userController.registerUser);
router.get('/users/:id', userController.getUserById);

module.exports = router;