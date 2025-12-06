const express = require('express');
const router = express.Router();
const { signup, login, updatePassword } = require('../controller/authController');
const { auth } = require('../middleware/auth');
const { userValidation, passwordUpdateValidation, validate } = require('../middleware/validation');
const { body } = require('express-validator');

router.post('/signup', userValidation, validate, signup);

router.post('/login', [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required')
], validate, login);

router.put('/update-password', auth, passwordUpdateValidation, validate, updatePassword);

module.exports = router;
