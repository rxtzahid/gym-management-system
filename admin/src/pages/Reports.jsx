import React from 'react';
import { MdBarChart } from 'react-icons/md';

const Reports = () => {
  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1><MdBarChart /> Reports</h1>
      </div>
      <div className="reports-grid">
        <div className="report-card">
          <h3>Revenue Report</h3>
          <p>View detailed revenue analytics</p>
          <button className="btn-secondary">View Report</button>
        </div>
        <div className="report-card">
          <h3>User Statistics</h3>
          <p>Analyze user growth and engagement</p>
          <button className="btn-secondary">View Report</button>
        </div>
        <div className="report-card">
          <h3>Gym Performance</h3>
          <p>Track gym utilization and metrics</p>
          <button className="btn-secondary">View Report</button>
        </div>
        <div className="report-card">
          <h3>Membership Analysis</h3>
          <p>Review membership trends and insights</p>
          <button className="btn-secondary">View Report</button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
