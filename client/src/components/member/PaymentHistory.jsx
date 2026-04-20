import React, { useState, useEffect } from 'react';
import usePayment from '../../hooks/usePayment';
import './Member.css';

const PaymentHistory = () => {
  const { verifyPayment } = usePayment();
  const [payments, setPayments] = useState([
    {
      id: 1,
      transactionId: 'TXN001234567890',
      amount: 29,
      date: '2024-04-01',
      method: 'BKash',
      status: 'success',
      description: 'Monthly Membership - Premium',
    },
    {
      id: 2,
      transactionId: 'TXN001234567891',
      amount: 29,
      date: '2024-03-01',
      method: 'Nagad',
      status: 'success',
      description: 'Monthly Membership - Premium',
    },
    {
      id: 3,
      transactionId: 'TXN001234567892',
      amount: 75,
      date: '2024-02-01',
      method: 'Credit Card',
      status: 'success',
      description: 'Quarterly Membership - Premium',
    },
    {
      id: 4,
      transactionId: 'TXN001234567893',
      amount: 50,
      date: '2024-01-15',
      method: 'SSL Commerz',
      status: 'pending',
      description: 'Premium Trainer Session',
    },
  ]);

  const [filter, setFilter] = useState('all');
  const [filteredPayments, setFilteredPayments] = useState(payments);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredPayments(payments);
    } else {
      setFilteredPayments(payments.filter(p => p.status === filter));
    }
  }, [filter]);

  const getStatusBadgeClass = (status) => {
    return `badge ${status === 'success' ? 'badge-success' : 'badge-pending'}`;
  };

  return (
    <div className="payment-history-container">
      <div className="history-header">
        <h1>Payment History</h1>
        <p>View all your transactions and invoices</p>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Payments
        </button>
        <button
          className={`filter-btn ${filter === 'success' ? 'active' : ''}`}
          onClick={() => setFilter('success')}
        >
          Successful
        </button>
        <button
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
      </div>

      {filteredPayments && filteredPayments.length > 0 ? (
        <div className="payments-table-container">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Date</th>
                <th>Description</th>
                <th>Method</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id}>
                  <td className="transaction-id">{payment.transactionId}</td>
                  <td>{new Date(payment.date).toLocaleDateString()}</td>
                  <td>{payment.description}</td>
                  <td>{payment.method}</td>
                  <td className="amount">${payment.amount}</td>
                  <td>
                    <span className={getStatusBadgeClass(payment.status)}>
                      {payment.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <button className="btn-view-receipt">Receipt</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-payments">
          <p>No payments found</p>
        </div>
      )}

      <div className="payment-summary">
        <h2>Summary</h2>
        <div className="summary-grid">
          <div className="summary-card">
            <h3>Total Spent</h3>
            <p className="summary-amount">${payments.reduce((sum, p) => sum + p.amount, 0)}</p>
          </div>
          <div className="summary-card">
            <h3>Successful Payments</h3>
            <p className="summary-amount">{payments.filter(p => p.status === 'success').length}</p>
          </div>
          <div className="summary-card">
            <h3>Pending Payments</h3>
            <p className="summary-amount">{payments.filter(p => p.status === 'pending').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
