import React, { useState } from 'react';
import './Gym.css';

const GymOwnerDashboard = () => {
  const [dashboardData] = useState({
    totalMembers: 250,
    activeMembers: 210,
    revenue: 12500,
    classes: 24,
    equipment: 45,
    reviews: 4.8,
  });

  return (
    <div className="gym-owner-dashboard">
      <div className="dashboard-header">
        <h1>Gym Owner Dashboard</h1>
        <p>Welcome back! Here's your gym overview</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Members</h3>
          <p className="stat-number">{dashboardData.totalMembers}</p>
          <span className="stat-change">+5 this month</span>
        </div>
        <div className="stat-card">
          <h3>Active Members</h3>
          <p className="stat-number">{dashboardData.activeMembers}</p>
          <span className="stat-change">84% active rate</span>
        </div>
        <div className="stat-card">
          <h3>Monthly Revenue</h3>
          <p className="stat-number">${dashboardData.revenue}</p>
          <span className="stat-change">+12% vs last month</span>
        </div>
        <div className="stat-card">
          <h3>Classes Offered</h3>
          <p className="stat-number">{dashboardData.classes}</p>
          <span className="stat-change">All active</span>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-section">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="action-btn">Add New Member</button>
            <button className="action-btn">Schedule Class</button>
            <button className="action-btn">View Payments</button>
            <button className="action-btn">Manage Equipment</button>
          </div>
        </div>

        <div className="content-section">
          <h2>Recent Members</h2>
          <table className="members-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Membership</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>Monthly</td>
                <td>2024-04-01</td>
                <td><span className="badge-active">Active</span></td>
              </tr>
              <tr>
                <td>Jane Smith</td>
                <td>Yearly</td>
                <td>2024-03-15</td>
                <td><span className="badge-active">Active</span></td>
              </tr>
              <tr>
                <td>Mike Johnson</td>
                <td>Monthly</td>
                <td>2024-02-28</td>
                <td><span className="badge-inactive">Inactive</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GymOwnerDashboard;
