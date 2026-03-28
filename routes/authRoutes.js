const express = require('express');
const router = express.Router();
const { signup, verifyOtp, login, verifyLoginOtp, logout } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);
router.post('/verify-login-otp', verifyLoginOtp);
router.post('/logout', logout);

module.exports = router;
