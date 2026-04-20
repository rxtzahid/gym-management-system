import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import '../Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/admin/dashboard-stats');
      setStats(data.stats);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stats');
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="admin-container"><div className="loading">Loading...</div></div>;
  }

  if (error) {
    return <div className="admin-container"><div className="error-message">{error}</div></div>;
  }

  return (
    <div className="admin-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome to the Gym Management System Admin Panel</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{stats?.totalUsers || 0}</div>
          <div className="stat-change">Active accounts</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Gyms</div>
          <div className="stat-value">{stats?.totalGyms || 0}</div>
          <div className="stat-change">Registered gyms</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Members</div>
          <div className="stat-value">{stats?.totalMembers || 0}</div>
          <div className="stat-change">Active members</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Revenue</div>
          <div className="stat-value">${stats?.totalRevenue || 0}</div>
          <div className="stat-change">All time</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Active Memberships</div>
          <div className="stat-value">{stats?.activeMemberships || 0}</div>
          <div className="stat-change">Current status</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Today's Attendance</div>
          <div className="stat-value">{stats?.todayAttendance || 0}</div>
          <div className="stat-change">Check-ins today</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Week Attendance</div>
          <div className="stat-value">{stats?.weekAttendance || 0}</div>
          <div className="stat-change">Last 7 days</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Gym Owners</div>
          <div className="stat-value">{stats?.totalGymOwners || 0}</div>
          <div className="stat-change">Active owners</div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Payments</h2>
        <div className="transactions-table">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentPayments?.slice(0, 10).map((payment, idx) => (
                <tr key={idx}>
                  <td>{payment.user?.firstName} {payment.user?.lastName}</td>
                  <td>${payment.amount}</td>
                  <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                  <td><span className={`badge badge-${payment.status}`}>{payment.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="dashboard-actions">
        <button className="action-btn" onClick={fetchDashboardStats}>
          Refresh Statistics
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
