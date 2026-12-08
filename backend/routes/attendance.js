const r = require('express').Router();
const { auth, hrOnly } = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

r.post('/checkin', auth, async (req, res) => {
  const date = today();
  if (await Attendance.findOne({ user: req.user.id, date }))
    return res.status(400).json({ message: 'Already checked in today' });
  const now = new Date();
  const isLate = now.getHours() > 10 || (now.getHours() === 10 && now.getMinutes() > 0);
  res.json(await Attendance.create({ user: req.user.id, date, checkIn: now, isLate }));
});

r.post('/checkout', auth, async (req, res) => {
  const a = await Attendance.findOne({ user: req.user.id, date: today() });
  if (!a) return res.status(400).json({ message: 'Check in first' });
  if (a.checkOut) return res.status(400).json({ message: 'Already checked out' });
  a.checkOut = new Date();
  a.workingHours = +((a.checkOut - a.checkIn) / 36e5).toFixed(2);
  let ded = 0;
  if (a.workingHours >= 8) a.status = 'Present';
  else if (a.workingHours >= 4) { a.status = 'Half Day'; ded = 0.5; }
  else { a.status = 'Absent'; ded = 1; }
  a.leaveDeducted = ded;
  await a.save();
  if (ded) await User.findByIdAndUpdate(req.user.id, { $inc: { leaveBalance: -ded } });
  res.json(a);
});

r.get('/me', auth, async (req, res) =>
  res.json(await Attendance.find({ user: req.user.id }).sort({ date: -1 })));

r.get('/all', auth, hrOnly, async (req, res) => {
  const q = req.query.date ? { date: req.query.date } : {};
  res.json(await Attendance.find(q).populate('user', 'name email').sort({ date: -1 }));
});

module.exports = r;