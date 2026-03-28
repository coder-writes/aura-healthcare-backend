const Doctor = require('../models/Doctor');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || 'fallback_secret_for_dev_only';
  return jwt.sign({ id }, secret, {
    expiresIn: '30d',
  });
};

// @desc    Register a new doctor
// @route   POST /api/doctors/register
// @access  Public
const registerDoctor = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      expertise,
      state,
      district,
      experience,
      consultationFee,
      about
    } = req.body;

    if (!firstName || !email || !phone || !password || !expertise || !state || !district || !experience || !consultationFee) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const doctorExists = await Doctor.findOne({ email });

    if (doctorExists) {
      return res.status(400).json({ success: false, message: 'Doctor already exists with this email' });
    }

    const doctor = await Doctor.create({
      firstName,
      lastName,
      email,
      phone,
      password,
      expertise,
      state,
      district,
      experience,
      consultationFee,
      about
    });

    if (doctor) {
      const token = generateToken(doctor._id);

      res.status(201).json({
        success: true,
        message: 'Doctor registered successfully',
        doctor: {
          _id: doctor._id,
          firstName: doctor.firstName,
          lastName: doctor.lastName,
          email: doctor.email,
          expertise: doctor.expertise,
          state: doctor.state,
          district: doctor.district
        },
        token
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid doctor data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error during doctor registration' });
  }
};

// @desc    Get all doctors / filter by state/district
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
  try {
    const { state, district } = req.query;
    
    let query = {};
    if (state) {
      query.state = { $regex: state, $options: 'i' }; // Case-insensitive match
    }
    if (district) {
      query.district = { $regex: district, $options: 'i' };
    }

    const doctors = await Doctor.find(query).select('-password');
    res.status(200).json({ success: true, count: doctors.length, doctors });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error while fetching doctors' });
  }
};

// Bulk register doctors
const bulkRegisterDoctors = async (req, res) => {
  const doctorsArray = req.body;

  if (!Array.isArray(doctorsArray) || doctorsArray.length === 0) {
    return res.status(400).json({ success: false, message: 'Must provide an array of doctors' });
  }

  try {
    const successInserted = [];
    const errors = [];

    for (const doc of doctorsArray) {
      try {
        const existingDoctor = await Doctor.findOne({ email: doc.email });
        if (existingDoctor) {
          errors.push({ email: doc.email, reason: 'Doctor already exists' });
          continue;
        }

        const newDoctor = new Doctor(doc);
        await newDoctor.save(); // pre-save hook handles hashing
        successInserted.push({ email: doc.email, id: newDoctor._id });
      } catch (err) {
        errors.push({ email: doc.email, reason: err.message });
      }
    }

    res.status(201).json({
      success: true,
      insertedCount: successInserted.length,
      successInserted,
      errors
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error during bulk insert' });
  }
};

module.exports = { registerDoctor, getDoctors, bulkRegisterDoctors };
