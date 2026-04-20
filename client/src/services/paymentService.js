import api from './api';

const paymentService = {
  getPaymentMethods: () => api.get('/payments/methods'),
  
  initiatePayment: (paymentData) => api.post('/payments/initiate', paymentData),
  
  verifyPayment: (transactionId) => api.post('/payments/verify', { transactionId }),
  
  getPaymentHistory: (params) => api.get('/payments/history', { params }),
  
  getPaymentDetails: (id) => api.get(`/payments/${id}`),
  
  refundPayment: (id, reason) => api.post(`/payments/${id}/refund`, { reason }),
  
  processBKash: (bkashData) => api.post('/payments/bkash', bkashData),
  
  processNagad: (nagadData) => api.post('/payments/nagad', nagadData),
  
  processSSLCommerz: (sslData) => api.post('/payments/ssl-commerz', sslData),
  
  processCreditCard: (cardData) => api.post('/payments/credit-card', cardData),
};

export default paymentService;
