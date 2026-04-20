const paymentHelper = {
  generateTransactionId: () => {
    return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9);
  },

  validateAmount: (amount) => {
    return amount > 0;
  },

  calculateFee: (amount, percentage = 0.02) => {
    return Math.round(amount * percentage);
  },
};

module.exports = paymentHelper;
