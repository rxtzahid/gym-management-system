const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    checkInTime: { type: Date, required: true },
    checkOutTime: Date,
    status: { type: String, enum: ['present', 'absent', 'late'], default: 'present' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Attendance', attendanceSchema);
