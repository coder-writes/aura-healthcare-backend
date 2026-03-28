const express = require('express');
const router = express.Router();
const { updateProfile, getMe } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');


// Get logged-in user details
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

module.exports = router;
