import React, { useState } from 'react';
import { toast } from 'react-toastify';
import BKash from './BKash';
import Nagad from './Nagad';
import SSLCommerz from './SSLCommerz';
import CreditCard from './CreditCard';

const PaymentGateway = ({ amount = 0, orderId = '' }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'bkash',
      name: 'BKash',
      icon: '📱',
      description: 'Mobile money transfer',
      component: BKash,
    },
    {
      id: 'nagad',
      name: 'Nagad',
      icon: '💳',
      description: 'Digital wallet payment',
      component: Nagad,
    },
    {
      id: 'ssl',
      name: 'SSL Commerz',
      icon: '🔒',
      description: 'Secure online payment',
      component: SSLCommerz,
    },
    {
      id: 'creditcard',
      name: 'Credit Card',
      icon: '💰',
      description: 'Visa, Mastercard',
      component: CreditCard,
    },
  ];

  const handlePaymentSubmit = async (paymentData) => {
    setIsProcessing(true);
    try {
      // Payment processing would happen here
      console.log('Processing payment:', paymentData);
      toast.success('Payment processed successfully!');
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const SelectedComponent = selectedMethod
    ? paymentMethods.find(m => m.id === selectedMethod)?.component
    : null;

  return (
    <div className="payment-gateway-container">
      <div className="gateway-header">
        <h1>Complete Your Payment</h1>
        <p>Order Amount: <strong>${amount}</strong></p>
      </div>

      {!selectedMethod ? (
        <div className="payment-methods">
          <h2>Select Payment Method</h2>
          <div className="methods-grid">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                className="method-card"
                onClick={() => setSelectedMethod(method.id)}
              >
                <span className="method-icon">{method.icon}</span>
                <h3>{method.name}</h3>
                <p>{method.description}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="payment-form-container">
          <button
            className="back-btn"
            onClick={() => setSelectedMethod(null)}
          >
            ← Change Payment Method
          </button>
          {SelectedComponent && (
            <SelectedComponent
              amount={amount}
              orderId={orderId}
              onSubmit={handlePaymentSubmit}
              isProcessing={isProcessing}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentGateway;
