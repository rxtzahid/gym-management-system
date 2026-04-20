import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useGym from '../../hooks/useGym';
import LoadingSpinner from '../common/LoadingSpinner';
import './Gym.css';

const GymDetails = () => {
  const { id } = useParams();
  const { currentGym, loading, fetchGymById } = useGym();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (id) {
      fetchGymById(id);
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (!currentGym) {
    return <div className="gym-details-container"><p>Gym not found</p></div>;
  }

  return (
    <div className="gym-details-container">
      <div className="gym-details-header">
        <h1>{currentGym.name}</h1>
        <div className="gym-rating-large">
          <span className="stars">⭐⭐⭐⭐⭐</span>
          <span className="rating-value">{currentGym.rating || 4.5} out of 5</span>
        </div>
      </div>

      <div className="gym-details-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'facilities' ? 'active' : ''}`}
          onClick={() => setActiveTab('facilities')}
        >
          Facilities
        </button>
        <button
          className={`tab-btn ${activeTab === 'pricing' ? 'active' : ''}`}
          onClick={() => setActiveTab('pricing')}
        >
          Pricing
        </button>
      </div>

      <div className="gym-details-content">
        {activeTab === 'overview' && (
          <div className="tab-content">
            <h2>About {currentGym.name}</h2>
            <p>{currentGym.description || 'No description available'}</p>
            
            <div className="gym-info-grid">
              <div className="info-item">
                <strong>Address:</strong>
                <p>{currentGym.address}, {currentGym.city}, {currentGym.state} {currentGym.zipCode}</p>
              </div>
              <div className="info-item">
                <strong>Phone:</strong>
                <p>{currentGym.phone}</p>
              </div>
              <div className="info-item">
                <strong>Email:</strong>
                <p>{currentGym.email}</p>
              </div>
              <div className="info-item">
                <strong>Website:</strong>
                <p>{currentGym.website || 'N/A'}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'facilities' && (
          <div className="tab-content">
            <h2>Facilities & Amenities</h2>
            <div className="facilities-list">
              {currentGym.facilities && currentGym.facilities.length > 0 ? (
                <ul>
                  {currentGym.facilities.map((facility, index) => (
                    <li key={index}>✓ {facility}</li>
                  ))}
                </ul>
              ) : (
                <p>No facilities information available</p>
              )}
            </div>
            <div className="amenities-list">
              <h3>Amenities</h3>
              {currentGym.amenities && currentGym.amenities.length > 0 ? (
                <ul>
                  {currentGym.amenities.map((amenity, index) => (
                    <li key={index}>⭕ {amenity}</li>
                  ))}
                </ul>
              ) : (
                <p>No amenities information available</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="tab-content">
            <h2>Membership Plans</h2>
            <div className="pricing-cards">
              <div className="pricing-card">
                <h3>Monthly</h3>
                <p className="price">$29<span>/month</span></p>
                <ul>
                  <li>✓ Unlimited access</li>
                  <li>✓ All equipment</li>
                  <li>✓ Locker facility</li>
                </ul>
                <button className="btn-primary">Choose Plan</button>
              </div>
              <div className="pricing-card featured">
                <span className="badge">Popular</span>
                <h3>Quarterly</h3>
                <p className="price">$75<span>/3 months</span></p>
                <ul>
                  <li>✓ Unlimited access</li>
                  <li>✓ All equipment</li>
                  <li>✓ Locker facility</li>
                  <li>✓ Personal trainer session</li>
                </ul>
                <button className="btn-primary">Choose Plan</button>
              </div>
              <div className="pricing-card">
                <h3>Yearly</h3>
                <p className="price">$250<span>/year</span></p>
                <ul>
                  <li>✓ Unlimited access</li>
                  <li>✓ All equipment</li>
                  <li>✓ Locker facility</li>
                  <li>✓ 2 Trainer sessions</li>
                </ul>
                <button className="btn-primary">Choose Plan</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="gym-details-actions">
        <button className="btn-primary btn-large">Join This Gym</button>
        <button className="btn-secondary btn-large">Contact Gym</button>
      </div>
    </div>
  );
};

export default GymDetails;
