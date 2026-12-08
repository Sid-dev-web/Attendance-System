const r = require('express').Router();
const { auth, hrOnly } = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const today = () => new Date().toLocaleDateString('en-CA');

r.get('/employee', auth, async (req, res) => {
  const u = await User.findById(req.user.id);
  const recs = await Attendance.find({ user: u._id, date: { $regex: '^' + today().slice(0, 7) } });
  const count = s => recs.filter(a => a.status === s).length;
  res.json({
    leaveBalance: u.leaveBalance,
    monthHours: +recs.reduce((t, a) => t + a.workingHours, 0).toFixed(2),
    presentDays: count('Present'), halfDays: count('Half Day'), absentDays: count('Absent'),
    lateDays: recs.filter(a => a.isLate).length
  });
});

r.get('/hr', auth, hrOnly, async (req, res) => {
  const total = await User.countDocuments({ role: 'employee' });
  const t = await Attendance.find({ date: today() });
  res.json({ totalEmployees: total, checkedInToday: t.length,
             lateToday: t.filter(a => a.isLate).length, notCheckedIn: total - t.length });
});

module.exports = r;