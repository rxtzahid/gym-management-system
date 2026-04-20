const Attendance = require('../models/Attendance');

const attendanceController = {
  checkIn: async (req, res) => {
    try {
      const attendance = new Attendance({
        member: req.user.id,
        gym: req.body.gymId,
        checkInTime: new Date(),
        status: 'present',
      });
      await attendance.save();
      res.status(201).json(attendance);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  checkOut: async (req, res) => {
    try {
      const attendance = await Attendance.findOneAndUpdate(
        { member: req.user.id, checkOutTime: null },
        { checkOutTime: new Date() },
        { new: true }
      );
      res.json(attendance);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getAttendanceHistory: async (req, res) => {
    try {
      const attendance = await Attendance.find({ member: req.user.id }).sort({ createdAt: -1 });
      res.json(attendance);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = attendanceController;
