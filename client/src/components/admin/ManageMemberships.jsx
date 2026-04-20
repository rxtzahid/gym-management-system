import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import '../Admin.css';

const ManageMemberships = () => {
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMemberships();
  }, [filter]);

  const fetchMemberships = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/memberships');
      setMemberships(data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch memberships');
      console.error('Error fetching memberships:', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteMembership = async (membershipId) => {
    if (window.confirm('Are you sure you want to delete this membership?')) {
      try {
        await api.delete(`/memberships/${membershipId}`);
        fetchMemberships();
      } catch (err) {
        setError('Failed to delete membership');
      }
    }
  };

  const getStatus = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    if (expiry < now) return 'expired';
    const daysLeft = Math.floor((expiry - now) / (1000 * 60 * 60 * 24));
    if (daysLeft <= 7) return 'expiring soon';
    return 'active';
  };

  let filteredMemberships = memberships.filter(m => {
    const status = getStatus(m.expiryDate);
    if (filter === 'active' && status !== 'active') return false;
    if (filter === 'expiring' && status !== 'expiring soon') return false;
    if (filter === 'expired' && status !== 'expired') return false;
    return true;
  }).filter(m =>
    m.member?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.member?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.gym?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="admin-container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="admin-container">
      <div className="section-header">
        <h1>Manage Memberships</h1>
        <div className="header-controls">
          <input
            type="text"
            placeholder="Search memberships..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Memberships</option>
            <option value="active">Active</option>
            <option value="expiring">Expiring Soon</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Gym</th>
              <th>Plan Type</th>
              <th>Amount</th>
              <th>Start Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMemberships.map((membership) => {
              const status = getStatus(membership.expiryDate);
              return (
                <tr key={membership._id}>
                  <td>{membership.member?.firstName} {membership.member?.lastName}</td>
                  <td>{membership.gym?.name}</td>
                  <td>{membership.planType}</td>
                  <td>${membership.amount}</td>
                  <td>{new Date(membership.startDate).toLocaleDateString()}</td>
                  <td>{new Date(membership.expiryDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${status}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="action-btn-small delete"
                      onClick={() => deleteMembership(membership._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredMemberships.length === 0 && (
        <div className="no-data">No memberships found matching your criteria.</div>
      )}
    </div>
  );
};

export default ManageMemberships;
