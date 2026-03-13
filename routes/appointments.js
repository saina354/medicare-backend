const express = require('express');
const router = express.Router();
const { getAppointments, getTodayAppointments, getAppointment, createAppointment, updateAppointmentStatus, updateAppointment, deleteAppointment } = require('../controllers/appointmentController');

router.get('/today', getTodayAppointments);
router.get('/', getAppointments);
router.get('/:id', getAppointment);
router.post('/', createAppointment);
router.put('/:id', updateAppointment);
router.patch('/:id/status', updateAppointmentStatus);
router.delete('/:id', deleteAppointment);

module.exports = router;
