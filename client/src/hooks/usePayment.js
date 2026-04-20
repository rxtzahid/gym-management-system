import paymentService from '../services/paymentService';

const usePayment = () => {
  const initiatePayment = async (paymentData) => {
    try {
      const response = await paymentService.initiatePayment(paymentData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const verifyPayment = async (transactionId) => {
    try {
      const response = await paymentService.verifyPayment(transactionId);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return {
    initiatePayment,
    verifyPayment,
  };
};

export default usePayment;
