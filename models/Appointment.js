const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  appointmentId: { type: String, unique: true },
  patientName: { type: String, required: true },
  patientId: { type: String },
  patientRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  doctor: { type: String, required: true },
  doctorId: { type: String },
  doctorRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  department: { type: String },
  date: { type: String, required: true }, // YYYY-MM-DD
  time: { type: String, required: true },
  type: {
    type: String,
    enum: ['Consultation', 'Follow-up', 'Surgery Review', 'Emergency', 'Routine Checkup'],
    default: 'Consultation'
  },
  status: {
    type: String,
    enum: ['Scheduled', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Scheduled'
  },
  notes: { type: String },
  prescription: { type: String },
  followUpDate: { type: String },
}, { timestamps: true });

appointmentSchema.pre('save', async function (next) {
  if (!this.appointmentId) {
    const count = await mongoose.model('Appointment').countDocuments();
    this.appointmentId = `APT-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
