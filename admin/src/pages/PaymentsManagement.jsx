import React, { useState } from 'react';
import { MdPayments, MdRefresh } from 'react-icons/md';

const PaymentsManagement = () => {
  const [payments, setPayments] = useState([]);

  return (
    <div className="payments-management-container">
      <div className="management-header">
        <h1><MdPayments /> Payments Management</h1>
        <button className="btn-primary">
          <MdRefresh /> Refresh
        </button>
      </div>
      <div className="table-container">
        <table className="management-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr><td colSpan="6" className="no-data">No payments found</td></tr>
            ) : (
              payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.transactionId}</td>
                  <td>{payment.user}</td>
                  <td>${payment.amount}</td>
                  <td>{payment.type}</td>
                  <td><span className="badge">{payment.status}</span></td>
                  <td>{payment.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentsManagement;
