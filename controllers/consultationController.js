const ConsultationNote = require('../models/ConsultationNote');

// Add a note
const addNote = async (req, res) => {
  const { patientId, message } = req.body;

  try {
    const note = new ConsultationNote({
      patient: patientId,
      provider: req.user._id,
      message,
    });

    await note.save();

    res.status(201).json({ success: true, note });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get notes for a patient
const getNotes = async (req, res) => {
  const { patientId } = req.query;

  try {
    const query = { provider: req.user._id };
    if (patientId) {
      query.patient = patientId;
    }

    // Populate patient name to display if needed
    const notes = await ConsultationNote.find(query)
      .populate('patient', 'fullName abhaId')
      .populate('provider', 'firstName lastName')
      .sort({ createdAt: 1 }); // Chronological order

    res.status(200).json({ success: true, notes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { addNote, getNotes };
