const mongoose = require('mongoose');

const consultationNoteSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true,
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  message: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('ConsultationNote', consultationNoteSchema);
