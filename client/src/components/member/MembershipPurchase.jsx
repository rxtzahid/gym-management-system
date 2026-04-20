import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './Member.css';

const MembershipPurchase = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedGym, setSelectedGym] = useState('');

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: 29,
      duration: '1 Month',
      features: ['Unlimited access', 'All equipment', 'Locker facility'],
    },
    {
      id: 'quarterly',
      name: 'Quarterly',
      price: 75,
      duration: '3 Months',
      features: ['Unlimited access', 'All equipment', 'Locker facility', 'Trainer session (1)'],
      popular: true,
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: 250,
      duration: '12 Months',
      features: ['Unlimited access', 'All equipment', 'Locker facility', 'Trainer sessions (4)', 'Nutrition guide'],
    },
  ];

  const handlePurchase = () => {
    if (!selectedPlan || !selectedGym) {
      toast.error('Please select both a plan and a gym');
      return;
    }
    toast.success('Proceeding to payment...');
    // Navigate to payment gateway
  };

  return (
    <div className="membership-purchase-container">
      <div className="purchase-header">
        <h1>Choose Your Membership Plan</h1>
        <p>Select the perfect plan for your fitness journey</p>
      </div>

      <div className="gym-selector">
        <label htmlFor="gym-select">Select a Gym</label>
        <select
          id="gym-select"
          value={selectedGym}
          onChange={(e) => setSelectedGym(e.target.value)}
          className="select-input"
        >
          <option value="">-- Choose a Gym --</option>
          <option value="gym1">Fitness Plus Gym - Downtown</option>
          <option value="gym2">Premium Fitness Center</option>
          <option value="gym3">City Fitness Club</option>
        </select>
      </div>

      <div className="pricing-plans">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && <span className="popular-badge">Most Popular</span>}
            <h3>{plan.name}</h3>
            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">{plan.price}</span>
              <span className="duration">/{plan.duration}</span>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index}>✓ {feature}</li>
              ))}
            </ul>
            <button
              className={`plan-select-btn ${selectedPlan === plan.id ? 'selected' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>

      <div className="purchase-summary">
        <h2>Order Summary</h2>
        <div className="summary-content">
          {selectedGym && (
            <div className="summary-item">
              <span>Selected Gym:</span>
              <strong>{selectedGym}</strong>
            </div>
          )}
          {selectedPlan && (
            <>
              <div className="summary-item">
                <span>Plan:</span>
                <strong>{plans.find(p => p.id === selectedPlan)?.name}</strong>
              </div>
              <div className="summary-item">
                <span>Duration:</span>
                <strong>{plans.find(p => p.id === selectedPlan)?.duration}</strong>
              </div>
              <div className="summary-item total">
                <span>Total:</span>
                <strong>${plans.find(p => p.id === selectedPlan)?.price}</strong>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="purchase-actions">
        <button className="btn-primary btn-large" onClick={handlePurchase}>
          Proceed to Payment
        </button>
        <button className="btn-secondary btn-large">Continue Shopping</button>
      </div>
    </div>
  );
};

export default MembershipPurchase;
