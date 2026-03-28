const express = require('express');
const { registerPatient, getPatients } = require('../controllers/patientController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', protect, registerPatient);
router.get('/', protect, getPatients);

module.exports = router;
