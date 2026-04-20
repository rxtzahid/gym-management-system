const express = require('express');
const paymentController = require('../controllers/paymentController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/initiate', authenticateToken, paymentController.initiatePayment);
router.post('/verify', authenticateToken, paymentController.verifyPayment);
router.get('/history', authenticateToken, paymentController.getPaymentHistory);

module.exports = router;
