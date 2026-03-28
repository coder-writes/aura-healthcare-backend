const express = require('express');
const router = express.Router();
const { registerDoctor, getDoctors, bulkRegisterDoctors } = require('../controllers/doctorController');

router.post('/register', registerDoctor);
router.post('/bulk-register', bulkRegisterDoctors);
router.get('/', getDoctors);

module.exports = router;
