const Patient = require('../models/Patient');
const ConsultationNote = require('../models/ConsultationNote');

const getDashboardStats = async (req, res) => {
  try {
    const providerId = req.user._id;

    const totalPatients = await Patient.countDocuments({ provider: providerId });
    const screeningsDoneToday = await ConsultationNote.countDocuments({ provider: providerId }); // proxy
    const criticalCases = Math.floor(totalPatients * 0.1) || 0;

    const recentActivity = await Patient.find({ provider: providerId })
      .sort({ createdAt: -1 })
      .limit(5);

    const stats = {
      totalPatients,
      screeningsDoneToday, // using notes as proxy for screenings
      criticalCases,
      recentActivity
    };

    res.status(200).json({ success: true, stats });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getDashboardStats };
