const Patient = require('../models/Patient');

// GET all patients
exports.getPatients = async (req, res) => {
  try {
    const { search, status, department, page = 1, limit = 10 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { patientId: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { condition: { $regex: search, $options: 'i' } },
      ];
    }
    if (status) query.status = status;
    if (department) query.department = { $regex: department, $options: 'i' };

    const total = await Patient.countDocuments(query);
    const patients = await Patient.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: patients,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single patient
exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      $or: [{ _id: req.params.id.match(/^[a-fA-F0-9]{24}$/) ? req.params.id : null }, { patientId: req.params.id }]
    });
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json({ success: true, data: patient });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE patient
exports.createPatient = async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json({ success: true, data: patient, message: 'Patient registered successfully' });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: 'Patient ID already exists' });
    res.status(400).json({ error: err.message });
  }
};

// UPDATE patient
exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json({ success: true, data: patient, message: 'Patient updated successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE patient
exports.deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json({ success: true, message: 'Patient record deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET stats for dashboard
exports.getPatientStats = async (req, res) => {
  try {
    const total = await Patient.countDocuments();
    const byStatus = await Patient.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const byDepartment = await Patient.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 6 }
    ]);
    res.json({ success: true, data: { total, byStatus, byDepartment } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
