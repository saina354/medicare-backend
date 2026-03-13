const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  patientId: {
    type: String,
    unique: true,
  },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  blood_group: { type: String, enum: ['A+','A-','B+','B-','O+','O-','AB+','AB-',''] },
  phone: { type: String, required: true, trim: true },
  email: { type: String, trim: true, lowercase: true },
  address: { type: String, trim: true },
  emergency_contact: { type: String },
  condition: { type: String },
  doctor: { type: String },
  department: { type: String },
  admission_date: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['Active', 'Critical', 'Stable', 'Discharged'],
    default: 'Active'
  },
  insurance: { type: String },
  allergies: [{ type: String }],
  medical_history: [{ type: String }],
  notes: { type: String },
}, { timestamps: true });

// Auto-generate patientId before saving
patientSchema.pre('save', async function (next) {
  if (!this.patientId) {
    const count = await mongoose.model('Patient').countDocuments();
    this.patientId = `MCR-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Patient', patientSchema);
