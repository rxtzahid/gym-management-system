const express = require('express');
const reportController = require('../controllers/reportController');
const authenticateToken = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.post('/generate', authenticateToken, adminMiddleware, reportController.generateReport);
router.get('/revenue', authenticateToken, adminMiddleware, reportController.getRevenueReport);
router.get('/attendance', authenticateToken, adminMiddleware, reportController.getAttendanceReport);
router.get('/membership', authenticateToken, adminMiddleware, reportController.getMembershipReport);

module.exports = router;
