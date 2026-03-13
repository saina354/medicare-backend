const Doctor = require('../models/Doctor');

exports.getDoctors = async (req, res) => {
  try {
    const { search, department, available } = req.query;
    const query = {};

    if (search) query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { specialization: { $regex: search, $options: 'i' } },
    ];
    if (department) query.department = { $regex: department, $options: 'i' };
    if (available !== undefined) query.available = available === 'true';

    const doctors = await Doctor.find(query).sort({ name: 1 });
    res.json({ success: true, data: doctors, total: doctors.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      $or: [
        { _id: req.params.id.match(/^[a-fA-F0-9]{24}$/) ? req.params.id : null },
        { doctorId: req.params.id }
      ]
    });
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
    res.json({ success: true, data: doctor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createDoctor = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json({ success: true, data: doctor, message: 'Doctor added successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
    res.json({ success: true, data: doctor, message: 'Doctor updated' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
    res.json({ success: true, message: 'Doctor removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
