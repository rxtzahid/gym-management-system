import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

const PaymentAnalytics = ({ data = {} }) => {
  const methodData = data.methodData || [
    { name: 'BKash', value: 4500 },
    { name: 'Nagad', value: 3200 },
    { name: 'SSLCommerz', value: 2100 },
    { name: 'Credit Card', value: 1800 },
  ];

  const trendData = data.trendData || [
    { month: 'Jan', amount: 12000 },
    { month: 'Feb', amount: 15000 },
    { month: 'Mar', amount: 13000 },
    { month: 'Apr', amount: 18000 },
    { month: 'May', amount: 16000 },
  ];

  const COLORS = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12'];

  return (
    <div className="payment-analytics-container">
      <h3>Payment Analytics</h3>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h4>Payment Methods Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={methodData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {methodData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `BDT ${value}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-card">
          <h4>Revenue Trend</h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `BDT ${value}`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#3498db"
                strokeWidth={2}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="analytics-summary">
        <div className="summary-item">
          <span className="label">Total Revenue</span>
          <p className="value">BDT {data.totalRevenue || '0'}</p>
        </div>
        <div className="summary-item">
          <span className="label">Total Transactions</span>
          <p className="value">{data.totalTransactions || '0'}</p>
        </div>
        <div className="summary-item">
          <span className="label">Success Rate</span>
          <p className="value">{data.successRate || '0'}%</p>
        </div>
        <div className="summary-item">
          <span className="label">Average Transaction</span>
          <p className="value">BDT {data.avgTransaction || '0'}</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentAnalytics;
