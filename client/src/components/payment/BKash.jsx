import React, { useState } from 'react';
import { toast } from 'react-toastify';

const BKash = ({ amount, onSubmit, isProcessing }) => {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    pin: '',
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
    
    if (!formData.phoneNumber || !formData.pin) {
      toast.error('Please fill all fields');
      return;
    }

    if (!/^\d{11}$/.test(formData.phoneNumber)) {
      toast.error('Please enter a valid 11-digit phone number');
      return;
    }

    onSubmit({
      method: 'bkash',
      amount,
      phoneNumber: formData.phoneNumber,
    });
  };

  return (
    <div className="payment-form bkash-form">
      <div className="form-header">
        <h2>BKash Payment</h2>
        <p>Amount to pay: <strong>${amount}</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="phoneNumber">BKash Phone Number</label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            placeholder="01700000000"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            disabled={isProcessing}
            maxLength="11"
          />
          <small>Enter your BKash registered phone number</small>
        </div>

        <div className="form-group">
          <label htmlFor="pin">BKash PIN</label>
          <input
            type="password"
            id="pin"
            name="pin"
            placeholder="Enter your PIN"
            value={formData.pin}
            onChange={handleInputChange}
            disabled={isProcessing}
          />
          <small>Your PIN will not be stored</small>
        </div>

        <div className="form-info">
          <p>ℹ️ You will receive a confirmation from BKash on your phone</p>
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
        <p>🔒 Your payment is secure and encrypted</p>
      </div>
    </div>
  );
};

export default BKash;
