const express = require('express');
const attendanceController = require('../controllers/attendanceController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/check-in', authenticateToken, attendanceController.checkIn);
router.post('/check-out', authenticateToken, attendanceController.checkOut);
router.get('/history', authenticateToken, attendanceController.getAttendanceHistory);

module.exports = router;
