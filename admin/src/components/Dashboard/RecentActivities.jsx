import React from 'react';
import { MdCheckCircle, MdError, MdInfo } from 'react-icons/md';

const RecentActivities = ({ activities = [] }) => {
  const defaultActivities = [
    {
      id: 1,
      type: 'success',
      message: 'New user registered: John Doe',
      timestamp: new Date(Date.now() - 1000000),
    },
    {
      id: 2,
      type: 'info',
      message: 'Membership renewed: Sarah Johnson',
      timestamp: new Date(Date.now() - 3000000),
    },
    {
      id: 3,
      type: 'success',
      message: 'Payment received: BDT 5000',
      timestamp: new Date(Date.now() - 5000000),
    },
    {
      id: 4,
      type: 'error',
      message: 'Payment failed: Transaction ID #12345',
      timestamp: new Date(Date.now() - 7000000),
    },
  ];

  const displayActivities = activities.length > 0 ? activities : defaultActivities;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <MdCheckCircle className="activity-icon success" />;
      case 'error':
        return <MdError className="activity-icon error" />;
      default:
        return <MdInfo className="activity-icon info" />;
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="recent-activities-container">
      <h3>Recent Activities</h3>
      <div className="activities-list">
        {displayActivities.map((activity) => (
          <div key={activity.id} className={`activity-item ${activity.type}`}>
            <div className="activity-icon-wrapper">
              {getIcon(activity.type)}
            </div>
            <div className="activity-content">
              <p className="activity-message">{activity.message}</p>
              <span className="activity-time">
                {formatTime(activity.timestamp)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;
