const Appointment = require('../models/Appointment');

exports.getAppointments = async (req, res) => {
  try {
    const { date, status, doctorId, patientId, page = 1, limit = 20 } = req.query;
    const query = {};

    if (date) query.date = date;
    if (status) query.status = status;
    if (doctorId) query.doctorId = doctorId;
    if (patientId) query.patientId = patientId;

    const total = await Appointment.countDocuments(query);
    const appointments = await Appointment.find(query)
      .sort({ date: 1, time: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: appointments, total, pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTodayAppointments = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const appointments = await Appointment.find({ date: today }).sort({ time: 1 });
    res.json({ success: true, data: appointments, total: appointments.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAppointment = async (req, res) => {
  try {
    const appt = await Appointment.findOne({
      $or: [
        { _id: req.params.id.match(/^[a-fA-F0-9]{24}$/) ? req.params.id : null },
        { appointmentId: req.params.id }
      ]
    });
    if (!appt) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ success: true, data: appt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createAppointment = async (req, res) => {
  try {
    const appt = new Appointment(req.body);
    await appt.save();
    res.status(201).json({ success: true, data: appt, message: 'Appointment booked successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, ...(req.body.notes && { prescription: req.body.notes }) },
      { new: true }
    );
    if (!appt) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ success: true, data: appt, message: 'Status updated' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!appt) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ success: true, data: appt });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndDelete(req.params.id);
    if (!appt) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ success: true, message: 'Appointment cancelled' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
