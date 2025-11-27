const Appointment = require('../models/Appointment');

// @desc    Get all appointments
// @route   GET /api/v1/appointments
// @access  Public
exports.getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find().populate('client').populate('service');
    res.status(200).json({ success: true, data: appointments });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Create new appointment
// @route   POST /api/v1/appointments
// @access  Public
exports.createAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Update appointment
// @route   PUT /api/v1/appointments/:id
// @access  Public
exports.updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!appointment) {
      return res.status(400).json({ success: false });
    }
    res.status(200).json({ success: true, data: appointment });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};

// @desc    Delete appointment
// @route   DELETE /api/v1/appointments/:id
// @access  Public
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(400).json({ success: false });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false });
  }
};
