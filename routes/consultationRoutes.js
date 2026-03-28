const express = require('express');
const { addNote, getNotes } = require('../controllers/consultationController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, addNote);
router.get('/', protect, getNotes);

module.exports = router;
