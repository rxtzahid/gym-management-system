import React, { useState } from 'react';
import { MdEdit, MdRefund, MdVisibility, MdMoreVert } from 'react-icons/md';

const PaymentList = ({ payments = [], onRefund, onViewDetails }) => {
  const [expandedPayment, setExpandedPayment] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'success';
      case 'pending':
        return 'pending';
      case 'failed':
        return 'failed';
      case 'refunded':
        return 'refunded';
      default:
        return 'default';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
    }).format(amount);
  };

  return (
    <div className="payment-list-container">
      <h3>Payment Transactions</h3>

      {payments.length > 0 ? (
        <div className="table-responsive">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>User</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment._id || payment.id}>
                  <td className="transaction-id">{payment.transactionId}</td>
                  <td>{payment.user?.firstName} {payment.user?.lastName}</td>
                  <td className="amount">{formatCurrency(payment.amount)}</td>
                  <td>
                    <span className="method-badge">{payment.paymentMethod}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusColor(payment.status)}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon view"
                        onClick={() => onViewDetails?.(payment)}
                        title="View Details"
                      >
                        <MdVisibility />
                      </button>
                      {payment.status === 'success' && (
                        <button
                          className="btn-icon refund"
                          onClick={() => onRefund?.(payment._id || payment.id)}
                          title="Refund Payment"
                        >
                          <MdRefund />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <p>No payments found</p>
        </div>
      )}
    </div>
  );
};

export default PaymentList;
