const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

exports.getStats = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [
      totalPatients,
      criticalPatients,
      totalDoctors,
      availableDoctors,
      todayAppointments,
      pendingAppointments,
      patientsByStatus,
      patientsByDept,
      recentPatients,
      appointmentsByStatus,
    ] = await Promise.all([
      Patient.countDocuments(),
      Patient.countDocuments({ status: 'Critical' }),
      Doctor.countDocuments(),
      Doctor.countDocuments({ available: true }),
      Appointment.countDocuments({ date: today }),
      Appointment.countDocuments({ status: { $in: ['Scheduled', 'Confirmed'] } }),
      Patient.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Patient.aggregate([
        { $match: { department: { $ne: null, $ne: '' } } },
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 }
      ]),
      Patient.find().sort({ createdAt: -1 }).limit(5).select('name patientId status department createdAt'),
      Appointment.aggregate([
        { $match: { date: today } },
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
    ]);

    // Monthly trend (last 6 months from DB)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    const monthlyPatients = await Patient.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const monthlyTrend = monthlyPatients.map(m => ({
      month: monthNames[m._id.month - 1],
      patients: m.count
    }));

    const deptColors = ['#ef4444','#3b82f6','#8b5cf6','#ec4899','#10b981','#f59e0b'];
    const departments = patientsByDept.map((d, i) => ({
      name: d._id,
      patients: d.count,
      color: deptColors[i] || '#64748b'
    }));

    res.json({
      success: true,
      data: {
        totalPatients,
        criticalPatients,
        totalDoctors,
        availableDoctors,
        todayAppointments,
        pendingAppointments,
        bedOccupancy: Math.min(Math.round((totalPatients / 200) * 100), 100),
        totalBeds: 200,
        occupiedBeds: Math.min(totalPatients, 200),
        patientsByStatus,
        departments,
        monthlyTrend,
        recentPatients,
        appointmentsByStatus,
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
