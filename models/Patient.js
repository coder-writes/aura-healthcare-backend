const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true,
  },
  abhaId: {
    type: String,
    required: true,
    unique: true,
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // The health worker who onboarded this patient
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
