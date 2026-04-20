const Payment = require('../models/Payment');
const paymentHelper = require('../utils/paymentHelper');
const sendEmail = require('../utils/sendEmail');

const paymentService = {
  processPayment: async (paymentData) => {
    try {
      const { user, gym, amount, paymentMethod, transactionId } = paymentData;

      // Validate amount
      if (!paymentHelper.validateAmount(amount)) {
        throw new Error('Invalid amount');
      }

      // Calculate fee
      const fee = paymentHelper.calculateFee(amount);
      const totalAmount = amount + fee;

      // Create payment record
      const payment = new Payment({
        user,
        gym,
        amount,
        fee,
        totalAmount,
        paymentMethod,
        transactionId: transactionId || paymentHelper.generateTransactionId(),
        status: 'pending',
      });

      await payment.save();

      // In production, integrate with actual payment gateway
      // For now, mark as completed after a delay
      setTimeout(async () => {
        payment.status = 'completed';
        await payment.save();
      }, 1000);

      return {
        success: true,
        message: 'Payment initiated successfully',
        payment,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },

  refundPayment: async (transactionId) => {
    try {
      const payment = await Payment.findOne({ transactionId });

      if (!payment) {
        throw new Error('Payment not found');
      }

      if (payment.status !== 'completed') {
        throw new Error('Can only refund completed payments');
      }

      payment.status = 'refunded';
      payment.refundedAt = new Date();
      await payment.save();

      return {
        success: true,
        message: 'Payment refunded successfully',
        payment,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },

  verifyPaymentStatus: async (transactionId) => {
    try {
      const payment = await Payment.findOne({ transactionId });

      if (!payment) {
        throw new Error('Payment not found');
      }

      return {
        success: true,
        payment,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },

  getPaymentHistory: async (userId, options = {}) => {
    try {
      const { limit = 10, skip = 0, status } = options;
      const query = { user: userId };
      
      if (status) {
        query.status = status;
      }

      const payments = await Payment.find(query)
        .populate('gym', 'name')
        .limit(limit)
        .skip(skip)
        .sort({ createdAt: -1 });

      const total = await Payment.countDocuments(query);

      return {
        success: true,
        payments,
        pagination: {
          total,
          limit,
          skip,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },

  getGymRevenue: async (gymId, options = {}) => {
    try {
      const { startDate, endDate } = options;
      const query = { gym: gymId, status: 'completed' };

      if (startDate && endDate) {
        query.createdAt = {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        };
      }

      const payments = await Payment.find(query);
      const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
      const totalFees = payments.reduce((sum, p) => sum + (p.fee || 0), 0);

      return {
        success: true,
        revenue: {
          totalRevenue,
          totalFees,
          netRevenue: totalRevenue - totalFees,
          transactionCount: payments.length,
          averageTransaction: payments.length > 0 
            ? Math.round(totalRevenue / payments.length)
            : 0,
        },
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },
};

module.exports = paymentService;
