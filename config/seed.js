require('dotenv').config();
const mongoose = require('mongoose');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

const connectDB = require('./db');

const seedData = async () => {
  await connectDB();

  console.log('🌱 Seeding database...');

  // Clear existing
  await Patient.deleteMany();
  await Doctor.deleteMany();
  await Appointment.deleteMany();
  await User.deleteMany();

  // Create admin user
  await User.create({
    name: 'Dr. Admin',
    email: 'admin@medicare.com',
    password: 'admin123',
    role: 'admin'
  });
  console.log('✅ Admin user: admin@medicare.com / admin123');

  // Seed Doctors
  const doctors = await Doctor.insertMany([
    { name: 'Dr. Priya Mehta', specialization: 'Cardiology', department: 'Cardiology', qualification: 'MBBS, MD (Cardiology), DM', experience: '15 years', phone: '+91 98000 11111', email: 'priya.mehta@medicare.com', consultationFee: 800, rating: 4.9, totalPatients: 1240, available: true, schedule: { monday: '9AM-5PM', tuesday: '9AM-5PM', wednesday: '9AM-1PM', thursday: '9AM-5PM', friday: '9AM-5PM' } },
    { name: 'Dr. Suresh Patel', specialization: 'Orthopedics', department: 'Orthopedics', qualification: 'MBBS, MS (Ortho)', experience: '12 years', phone: '+91 98000 22222', email: 'suresh.patel@medicare.com', consultationFee: 700, rating: 4.8, totalPatients: 980, available: true, schedule: { monday: '10AM-6PM', tuesday: '10AM-6PM', wednesday: '10AM-6PM', friday: '10AM-6PM' } },
    { name: 'Dr. Anita Singh', specialization: 'Obstetrics & Gynecology', department: 'OB/GYN', qualification: 'MBBS, MD (OBG)', experience: '10 years', phone: '+91 98000 33333', email: 'anita.singh@medicare.com', consultationFee: 750, rating: 4.9, totalPatients: 1560, available: true },
    { name: 'Dr. Rahul Agarwal', specialization: 'Neurology', department: 'Neurology', qualification: 'MBBS, MD, DM (Neurology)', experience: '18 years', phone: '+91 98000 44444', email: 'rahul.agarwal@medicare.com', consultationFee: 1000, rating: 4.7, totalPatients: 760, available: false },
    { name: 'Dr. Kavita Sharma', specialization: 'Pediatrics', department: 'Pediatrics', qualification: 'MBBS, MD (Pediatrics)', experience: '8 years', phone: '+91 98000 55555', email: 'kavita.sharma@medicare.com', consultationFee: 600, rating: 4.9, totalPatients: 2100, available: true },
  ]);
  console.log(`✅ ${doctors.length} doctors seeded`);

  // Seed Patients
  const today = new Date().toISOString().split('T')[0];
  const patients = await Patient.insertMany([
    { name: 'Rajesh Kumar Sharma', age: 45, gender: 'Male', blood_group: 'B+', phone: '+91 98765 43210', email: 'rajesh@email.com', address: 'Sector 12, Noida, UP', condition: 'Hypertension', doctor: 'Dr. Priya Mehta', department: 'Cardiology', status: 'Active', insurance: 'Star Health', allergies: ['Penicillin'] },
    { name: 'Sunita Devi Gupta', age: 32, gender: 'Female', blood_group: 'O+', phone: '+91 87654 32109', condition: 'Pregnancy (32 weeks)', doctor: 'Dr. Anita Singh', department: 'OB/GYN', status: 'Active', insurance: 'HDFC ERGO' },
    { name: 'Amit Verma', age: 28, gender: 'Male', blood_group: 'A+', phone: '+91 76543 21098', condition: 'Fracture - Left Femur', doctor: 'Dr. Suresh Patel', department: 'Orthopedics', status: 'Critical', allergies: ['Aspirin'] },
    { name: 'Meera Pillai', age: 55, gender: 'Female', blood_group: 'AB-', phone: '+91 65432 10987', condition: 'Type 2 Diabetes', doctor: 'Dr. Rahul Agarwal', department: 'Neurology', status: 'Stable', insurance: 'Max Bupa' },
    { name: 'Suresh Babu', age: 62, gender: 'Male', blood_group: 'O-', phone: '+91 54321 09876', condition: 'Coronary Artery Disease', doctor: 'Dr. Priya Mehta', department: 'Cardiology', status: 'Critical', insurance: 'LIC Health' },
  ]);
  console.log(`✅ ${patients.length} patients seeded`);

  // Seed Appointments
  await Appointment.insertMany([
    { patientName: 'Rajesh Kumar Sharma', doctor: 'Dr. Priya Mehta', department: 'Cardiology', date: today, time: '10:00 AM', type: 'Consultation', status: 'Confirmed', notes: 'Regular hypertension checkup' },
    { patientName: 'Sunita Devi Gupta', doctor: 'Dr. Anita Singh', department: 'OB/GYN', date: today, time: '11:30 AM', type: 'Follow-up', status: 'In Progress', notes: '32-week prenatal checkup' },
    { patientName: 'Amit Verma', doctor: 'Dr. Suresh Patel', department: 'Orthopedics', date: today, time: '2:00 PM', type: 'Surgery Review', status: 'Scheduled', notes: 'Post-surgery review' },
    { patientName: 'Meera Pillai', doctor: 'Dr. Rahul Agarwal', department: 'Neurology', date: today, time: '3:30 PM', type: 'Consultation', status: 'Scheduled', notes: 'Migraine consultation' },
  ]);
  console.log('✅ Appointments seeded');

  console.log('\n🎉 Database seeded successfully!');
  console.log('📧 Login: admin@medicare.com | 🔑 Password: admin123');
  process.exit(0);
};

seedData().catch(err => { console.error(err); process.exit(1); });
