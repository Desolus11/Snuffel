const express = require('express');
const router = express.Router();

// Import controller methods
const { getAppointments, createAppointment, updateAppointment, deleteAppointment } = require('../controllers/appointments');

router.route('/').get(getAppointments).post(createAppointment);
router.route('/:id').put(updateAppointment).delete(deleteAppointment);

module.exports = router;
