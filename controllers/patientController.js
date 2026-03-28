const Patient = require('../models/Patient');

// Register a new patient
const registerPatient = async (req, res) => {
  const { fullName, age, gender, abhaId } = req.body;

  try {
    const existingPatient = await Patient.findOne({ abhaId });
    if (existingPatient) {
      return res.status(400).json({ success: false, message: 'Patient with this ABHA ID already exists' });
    }

    const patient = new Patient({
      fullName,
      age,
      gender,
      abhaId,
      provider: req.user._id // from auth middleware
    });

    await patient.save();

    res.status(201).json({ success: true, patient });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get all patients onboarded by the currently logged-in provider
const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find({ provider: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, patients });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { registerPatient, getPatients };
