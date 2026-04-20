const express = require('express');
const adminController = require('../controllers/adminController');
const authenticateToken = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// Dashboard endpoints
router.get('/dashboard-stats', authenticateToken, adminMiddleware, adminController.getDashboardStats);
router.get('/reports', authenticateToken, adminMiddleware, adminController.getReports);
router.get('/users', authenticateToken, adminMiddleware, adminController.getAllUsers);
router.put('/users/:userId/toggle-status', authenticateToken, adminMiddleware, adminController.toggleUserStatus);
router.get('/gym-stats', authenticateToken, adminMiddleware, adminController.getGymStats);

module.exports = router;
