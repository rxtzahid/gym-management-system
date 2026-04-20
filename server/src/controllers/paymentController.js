const Payment = require('../models/Payment');
const paymentHelper = require('../utils/paymentHelper');

const paymentController = {
  initiatePayment: async (req, res) => {
    try {
      const { amount, paymentMethod, gymId } = req.body;
      
      if (!paymentHelper.validateAmount(amount)) {
        return res.status(400).json({ message: 'Invalid amount' });
      }

      const transactionId = paymentHelper.generateTransactionId();
      const payment = new Payment({
        user: req.user.id,
        gym: gymId,
        amount,
        paymentMethod,
        transactionId,
        status: 'pending',
      });

      await payment.save();
      res.status(201).json(payment);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  verifyPayment: async (req, res) => {
    try {
      const { transactionId } = req.body;
      const payment = await Payment.findOne({ transactionId });
      
      if (!payment) {
        return res.status(404).json({ message: 'Payment not found' });
      }

      res.json(payment);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getPaymentHistory: async (req, res) => {
    try {
      const payments = await Payment.find({ user: req.user.id }).sort({ createdAt: -1 });
      res.json(payments);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = paymentController;
