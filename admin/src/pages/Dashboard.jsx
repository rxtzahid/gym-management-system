import React from 'react';
import { MdDashboard } from 'react-icons/md';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1><MdDashboard /> Admin Dashboard</h1>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-grid">
          <div className="card">
            <h3>Total Users</h3>
            <p className="stat">0</p>
          </div>
          <div className="card">
            <h3>Total Gyms</h3>
            <p className="stat">0</p>
          </div>
          <div className="card">
            <h3>Total Revenue</h3>
            <p className="stat">$0</p>
          </div>
          <div className="card">
            <h3>Active Memberships</h3>
            <p className="stat">0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
