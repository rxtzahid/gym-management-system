import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import '../Admin.css';

const ManagePayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('completed');
  const [searchTerm, setSearchTerm] = useState('');
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    fetchPayments();
  }, [filter]);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { status: filter } : {};
      const { data } = await api.get('/payments', { params });
      setPayments(data);
      
      // Calculate total revenue
      const revenue = data.reduce((sum, p) => sum + (p.amount || 0), 0);
      setTotalRevenue(revenue);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch payments');
      console.error('Error fetching payments:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter(payment =>
    payment.user?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.user?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPaymentMethodColor = (method) => {
    const colors = {
      'bkash': '#ff6b35',
      'nagad': '#e74c3c',
      'sslcommerz': '#3498db',
      'creditcard': '#667eea',
    };
    return colors[method?.toLowerCase()] || '#999';
  };

  if (loading) {
    return <div className="admin-container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="admin-container">
      <div className="section-header">
        <h1>Manage Payments</h1>
        <div className="header-controls">
          <input
            type="text"
            placeholder="Search payments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Payments</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>
      </div>

      <div className="revenue-card">
        <h3>Total Revenue</h3>
        <div className="revenue-amount">${totalRevenue.toFixed(2)}</div>
        <p>{filteredPayments.length} transactions</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((payment) => (
              <tr key={payment._id}>
                <td><code>{payment.transactionId}</code></td>
                <td>{payment.user?.firstName} {payment.user?.lastName}</td>
                <td>${payment.amount}</td>
                <td>
                  <span
                    className="method-badge"
                    style={{ backgroundColor: getPaymentMethodColor(payment.paymentMethod) }}
                  >
                    {payment.paymentMethod}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${payment.status}`}>
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </span>
                </td>
                <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredPayments.length === 0 && (
        <div className="no-data">No payments found matching your criteria.</div>
      )}
    </div>
  );
};

export default ManagePayments;
