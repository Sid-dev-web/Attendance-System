const mongoose = require('mongoose');
const s = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },          // YYYY-MM-DD
  checkIn: Date,
  checkOut: Date,
  workingHours: { type: Number, default: 0 },
  status: { type: String, enum: ['Checked In', 'Present', 'Half Day', 'Absent'], default: 'Checked In' },
  isLate: { type: Boolean, default: false },
  leaveDeducted: { type: Number, default: 0 }
});
s.index({ user: 1, date: 1 }, { unique: true });   // one record per user per day
module.exports = mongoose.model('Attendance', s);