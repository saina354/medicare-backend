const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  doctorId: { type: String, unique: true },
  name: { type: String, required: true, trim: true },
  specialization: { type: String, required: true },
  department: { type: String, required: true },
  qualification: { type: String },
  experience: { type: String },
  phone: { type: String },
  email: { type: String, trim: true, lowercase: true },
  consultationFee: { type: Number, default: 0 },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalPatients: { type: Number, default: 0 },
  available: { type: Boolean, default: true },
  schedule: {
    monday: { type: String, default: 'OFF' },
    tuesday: { type: String, default: 'OFF' },
    wednesday: { type: String, default: 'OFF' },
    thursday: { type: String, default: 'OFF' },
    friday: { type: String, default: 'OFF' },
    saturday: { type: String, default: 'OFF' },
    sunday: { type: String, default: 'OFF' },
  },
}, { timestamps: true });

doctorSchema.pre('save', async function (next) {
  if (!this.doctorId) {
    const count = await mongoose.model('Doctor').countDocuments();
    this.doctorId = `MCR-DOC-${String(count + 1).padStart(3, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Doctor', doctorSchema);
