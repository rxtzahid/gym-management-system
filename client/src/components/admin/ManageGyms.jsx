import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import '../Admin.css';

const ManageGyms = () => {
  const [gyms, setGyms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [gymStats, setGymStats] = useState({});

  useEffect(() => {
    fetchGyms();
  }, []);

  const fetchGyms = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/gyms');
      setGyms(data);
      await fetchGymStats();
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch gyms');
      console.error('Error fetching gyms:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchGymStats = async () => {
    try {
      const { data } = await api.get('/admin/gym-stats');
      const statsMap = {};
      data.stats?.forEach(stat => {
        statsMap[stat._id] = stat;
      });
      setGymStats(statsMap);
    } catch (err) {
      console.error('Error fetching gym stats:', err);
    }
  };

  const toggleGymStatus = async (gymId) => {
    try {
      await api.put(`/gyms/${gymId}`, {
        isActive: !gyms.find(g => g._id === gymId)?.isActive
      });
      fetchGyms();
    } catch (err) {
      setError('Failed to update gym status');
    }
  };

  const deleteGym = async (gymId) => {
    if (window.confirm('Are you sure you want to delete this gym?')) {
      try {
        await api.delete(`/gyms/${gymId}`);
        fetchGyms();
      } catch (err) {
        setError('Failed to delete gym');
      }
    }
  };

  const filteredGyms = gyms.filter(gym =>
    gym.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gym.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="admin-container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="admin-container">
      <div className="section-header">
        <h1>Manage Gyms</h1>
        <input
          type="text"
          placeholder="Search gyms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Members</th>
              <th>Revenue</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredGyms.map((gym) => {
              const stats = gymStats[gym._id];
              return (
                <tr key={gym._id}>
                  <td><strong>{gym.name}</strong></td>
                  <td>{gym.city}</td>
                  <td>{stats?.memberCount || 0}</td>
                  <td>${stats?.revenue || 0}</td>
                  <td>
                    <span className={`status-badge ${gym.isActive ? 'active' : 'inactive'}`}>
                      {gym.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="action-btn-small"
                      onClick={() => toggleGymStatus(gym._id)}
                    >
                      {gym.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      className="action-btn-small delete"
                      onClick={() => deleteGym(gym._id)}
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

      {filteredGyms.length === 0 && (
        <div className="no-data">No gyms found matching your search.</div>
      )}
    </div>
  );
};

export default ManageGyms;
