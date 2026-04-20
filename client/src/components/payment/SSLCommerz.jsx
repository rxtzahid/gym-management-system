import React, { useState } from 'react';
import { toast } from 'react-toastify';

const SSLCommerz = ({ amount, orderId, onSubmit, isProcessing }) => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.cardNumber || !formData.cardHolder || !formData.expiryDate || !formData.cvv) {
      toast.error('Please fill all fields');
      return;
    }

    if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      toast.error('Please enter a valid 16-digit card number');
      return;
    }

    onSubmit({
      method: 'ssl_commerz',
      amount,
      orderId,
      cardNumber: formData.cardNumber.slice(-4),
    });
  };

  return (
    <div className="payment-form ssl-form">
      <div className="form-header">
        <h2>SSL Commerz Secure Payment</h2>
        <p>Amount to pay: <strong>${amount}</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="cardNumber">Card Number</label>
          <input
            type="text"
            id="cardNumber"
            name="cardNumber"
            placeholder="1234 5678 9012 3456"
            value={formData.cardNumber}
            onChange={handleInputChange}
            disabled={isProcessing}
            maxLength="19"
          />
          <small>Enter your 16-digit card number</small>
        </div>

        <div className="form-group">
          <label htmlFor="cardHolder">Cardholder Name</label>
          <input
            type="text"
            id="cardHolder"
            name="cardHolder"
            placeholder="John Doe"
            value={formData.cardHolder}
            onChange={handleInputChange}
            disabled={isProcessing}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date</label>
            <input
              type="text"
              id="expiryDate"
              name="expiryDate"
              placeholder="MM/YY"
              value={formData.expiryDate}
              onChange={handleInputChange}
              disabled={isProcessing}
              maxLength="5"
            />
          </div>
          <div className="form-group">
            <label htmlFor="cvv">CVV</label>
            <input
              type="text"
              id="cvv"
              name="cvv"
              placeholder="123"
              value={formData.cvv}
              onChange={handleInputChange}
              disabled={isProcessing}
              maxLength="4"
            />
          </div>
        </div>

        <div className="form-info">
          <p>ℹ️ This is a secure SSL encrypted payment</p>
        </div>

        <button
          type="submit"
          className="btn-primary btn-large"
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : `Pay $${amount}`}
        </button>
      </form>

      <div className="payment-footer">
        <p>🔒 Your payment information is PCI DSS compliant and secure</p>
      </div>
    </div>
  );
};

export default SSLCommerz;
