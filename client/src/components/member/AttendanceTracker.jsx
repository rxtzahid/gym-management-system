import React, { useState } from 'react';
import './Member.css';

const AttendanceTracker = () => {
  const [attendanceData] = useState([
    { date: '2024-04-19', checkIn: '06:30 AM', checkOut: '07:30 AM', duration: '1h' },
    { date: '2024-04-18', checkIn: '05:45 AM', checkOut: '06:45 AM', duration: '1h' },
    { date: '2024-04-17', checkIn: '06:15 AM', checkOut: '07:45 AM', duration: '1.5h' },
    { date: '2024-04-16', checkIn: '07:00 AM', checkOut: '08:15 AM', duration: '1.25h' },
    { date: '2024-04-15', checkIn: '06:00 AM', checkOut: '07:30 AM', duration: '1.5h' },
  ]);

  const [stats] = useState({
    monthlyVisits: 12,
    totalVisits: 156,
    averageSessionTime: '1.2 hours',
    streakDays: 8,
    weeklyGoal: 4,
    weeklyAchieved: 3,
  });

  return (
    <div className="attendance-tracker-container">
      <div className="tracker-header">
        <h1>Attendance Tracker</h1>
        <p>Monitor your gym visits and progress</p>
      </div>

      <div className="stats-overview">
        <div className="stat-card compact">
          <h3>Monthly Visits</h3>
          <p className="stat-value">{stats.monthlyVisits}</p>
        </div>
        <div className="stat-card compact">
          <h3>Total Visits</h3>
          <p className="stat-value">{stats.totalVisits}</p>
        </div>
        <div className="stat-card compact">
          <h3>Avg Session</h3>
          <p className="stat-value">{stats.averageSessionTime}</p>
        </div>
        <div className="stat-card compact">
          <h3>Current Streak</h3>
          <p className="stat-value">{stats.streakDays} 🔥</p>
        </div>
      </div>

      <div className="weekly-progress">
        <h2>Weekly Goal Progress</h2>
        <div className="progress-container">
          <div className="progress-info">
            <span>Weekly Target: {stats.weeklyGoal} visits</span>
            <span>Completed: {stats.weeklyAchieved} visits</span>
          </div>
          <div className="progress-bar-large">
            <div 
              className="progress-fill" 
              style={{ width: `${(stats.weeklyAchieved / stats.weeklyGoal) * 100}%` }}
            ></div>
          </div>
          <p className="progress-percentage">
            {Math.round((stats.weeklyAchieved / stats.weeklyGoal) * 100)}% Complete
          </p>
        </div>
      </div>

      <div className="attendance-history">
        <h2>Recent Check-ins</h2>
        <div className="attendance-list">
          {attendanceData && attendanceData.length > 0 ? (
            attendanceData.map((record, index) => (
              <div key={index} className="attendance-item">
                <div className="attendance-date">
                  <strong>{new Date(record.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</strong>
                </div>
                <div className="attendance-times">
                  <span className="time-label">Check-in:</span>
                  <span className="time-value">{record.checkIn}</span>
                  <span className="time-label">Check-out:</span>
                  <span className="time-value">{record.checkOut}</span>
                </div>
                <div className="attendance-duration">
                  <strong>{record.duration}</strong>
                </div>
              </div>
            ))
          ) : (
            <p>No attendance records found</p>
          )}
        </div>
      </div>

      <div className="tracker-actions">
        <button className="btn-primary">Check In Now</button>
        <button className="btn-secondary">View Full History</button>
      </div>
    </div>
  );
};

export default AttendanceTracker;
