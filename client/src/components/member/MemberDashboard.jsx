import React, { useState } from 'react';
import useAuth from '../../hooks/useAuth';
import './Member.css';

const MemberDashboard = () => {
  const { user } = useAuth();
  const [memberData] = useState({
    currentMembership: 'Premium',
    expiryDate: '2024-12-31',
    visitThisMonth: 12,
    lastVisit: '2024-04-19',
    totalVisits: 156,
    trainer: 'John Smith',
  });

  return (
    <div className="member-dashboard">
      <div className="dashboard-welcome">
        <h1>Welcome, {user?.firstName}! 👋</h1>
        <p>Here's your gym progress overview</p>
      </div>

      <div className="membership-card">
        <div className="card-header">
          <h2>Your Membership</h2>
          <span className="membership-badge active">Active</span>
        </div>
        <div className="card-body">
          <div className="membership-info">
            <div className="info-item">
              <label>Plan Type</label>
              <p>{memberData.currentMembership}</p>
            </div>
            <div className="info-item">
              <label>Expires On</label>
              <p>{memberData.expiryDate}</p>
            </div>
            <div className="info-item">
              <label>Assigned Trainer</label>
              <p>{memberData.trainer}</p>
            </div>
          </div>
        </div>
        <div className="card-footer">
          <button className="btn-primary">Renew Membership</button>
          <button className="btn-secondary">View Details</button>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-box">
          <h3>Visits This Month</h3>
          <p className="stat-value">{memberData.visitThisMonth}</p>
          <small>Last visit: {memberData.lastVisit}</small>
        </div>
        <div className="stat-box">
          <h3>Total Visits</h3>
          <p className="stat-value">{memberData.totalVisits}</p>
          <small>All time</small>
        </div>
        <div className="stat-box">
          <h3>Progress</h3>
          <div className="progress-bar">
            <div className="progress" style={{ width: '65%' }}></div>
          </div>
          <small>65% toward monthly goal</small>
        </div>
      </div>

      <div className="member-actions">
        <h2>Quick Actions</h2>
        <div className="action-grid">
          <button className="action-card">
            <h4>📊 Track Attendance</h4>
            <p>View your visit history</p>
          </button>
          <button className="action-card">
            <h4>💳 Payment History</h4>
            <p>View past transactions</p>
          </button>
          <button className="action-card">
            <h4>👥 Classes</h4>
            <p>View available classes</p>
          </button>
          <button className="action-card">
            <h4>⚙️ Settings</h4>
            <p>Update your profile</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;
