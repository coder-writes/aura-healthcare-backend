const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

// @desc    Book an appointment
// @route   POST /api/appointments/book
// @access  Private
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDateTime, reasonForVisit, notes } = req.body;
    const patientId = req.user._id;

    if (!doctorId || !appointmentDateTime || !reasonForVisit) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const patient = await User.findById(patientId);
    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctorId,
      appointmentDateTime,
      reasonForVisit,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error during appointment booking' });
  }
};

module.exports = {
  bookAppointment
};
