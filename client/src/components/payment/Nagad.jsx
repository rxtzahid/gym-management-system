import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Nagad = ({ amount, onSubmit, isProcessing }) => {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    password: '',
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
    
    if (!formData.phoneNumber || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }

    if (!/^\d{11}$/.test(formData.phoneNumber)) {
      toast.error('Please enter a valid 11-digit phone number');
      return;
    }

    onSubmit({
      method: 'nagad',
      amount,
      phoneNumber: formData.phoneNumber,
    });
  };

  return (
    <div className="payment-form nagad-form">
      <div className="form-header">
        <h2>Nagad Payment</h2>
        <p>Amount to pay: <strong>${amount}</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="phoneNumber">Nagad Phone Number</label>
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
          <small>Enter your Nagad registered phone number</small>
        </div>

        <div className="form-group">
          <label htmlFor="password">Nagad Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleInputChange}
            disabled={isProcessing}
          />
          <small>Your password will not be stored</small>
        </div>

        <div className="form-info">
          <p>ℹ️ You will receive an OTP on your registered phone</p>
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

export default Nagad;
