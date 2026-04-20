import React, { useEffect, useState } from 'react';
import useGym from '../../hooks/useGym';
import LoadingSpinner from '../common/LoadingSpinner';
import { toast } from 'react-toastify';
import './Gym.css';

const GymList = () => {
  const { gyms, loading, error, fetchGyms } = useGym();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredGyms, setFilteredGyms] = useState([]);

  useEffect(() => {
    fetchGyms();
  }, []);

  useEffect(() => {
    if (gyms && gyms.length > 0) {
      const filtered = gyms.filter(gym =>
        gym.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        gym.city.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredGyms(filtered);
    }
  }, [gyms, searchQuery]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="gym-list-container">
      <div className="gym-list-header">
        <h1>Find Your Perfect Gym</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by gym name or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="gyms-grid">
        {filteredGyms && filteredGyms.length > 0 ? (
          filteredGyms.map((gym) => (
            <div key={gym._id} className="gym-card">
              <div className="gym-card-header">
                <h3>{gym.name}</h3>
                <span className="gym-rating">⭐ {gym.rating || 4.5}</span>
              </div>
              <div className="gym-card-body">
                <p><strong>Location:</strong> {gym.city}, {gym.state}</p>
                <p><strong>Phone:</strong> {gym.phone}</p>
                <p><strong>Email:</strong> {gym.email}</p>
                {gym.description && <p>{gym.description.substring(0, 100)}...</p>}
              </div>
              <div className="gym-card-footer">
                <button className="btn-view">View Details</button>
                <button className="btn-join">Join Now</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No gyms found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GymList;
