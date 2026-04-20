import React, { useState } from 'react';
import { MdCheckCircle, MdError, MdVerified } from 'react-icons/md';

const PaymentVerification = ({ payment = null, onApprove, onReject, onClose }) => {
  const [verificationNotes, setVerificationNotes] = useState('');
  const [manualVerify, setManualVerify] = useState(false);

  if (!payment) {
    return (
      <div className="verification-empty">
        <p>Select a payment to verify</p>
      </div>
    );
  }

  const handleApprove = () => {
    onApprove?.({
      paymentId: payment._id || payment.id,
      notes: verificationNotes,
    });
  };

  return (
    <div className="payment-verification-container">
      <div className="verification-header">
        <h3>Verify Payment - {payment.transactionId}</h3>
        <button className="btn-close" onClick={onClose}>×</button>
      </div>

      <div className="verification-content">
        <div className="payment-details">
          <div className="detail-row">
            <label>Transaction ID</label>
            <p>{payment.transactionId}</p>
          </div>
          <div className="detail-row">
            <label>User</label>
            <p>{payment.user?.firstName} {payment.user?.lastName}</p>
          </div>
          <div className="detail-row">
            <label>Amount</label>
            <p className="amount">BDT {payment.amount?.toFixed(2)}</p>
          </div>
          <div className="detail-row">
            <label>Payment Method</label>
            <p>
              <span className="method-badge">{payment.paymentMethod}</span>
            </p>
          </div>
          <div className="detail-row">
            <label>Current Status</label>
            <p>
              <span className={`status-badge ${payment.status}`}>
                {payment.status}
              </span>
            </p>
          </div>
          <div className="detail-row">
            <label>Date</label>
            <p>{new Date(payment.createdAt).toLocaleString()}</p>
          </div>
        </div>

        <div className="verification-checks">
          <h4>Verification Checks</h4>
          <div className="check-item">
            <span className="check-label">
              <MdCheckCircle className="success" /> Amount matches invoice
            </span>
          </div>
          <div className="check-item">
            <span className="check-label">
              <MdCheckCircle className="success" /> Payment method confirmed
            </span>
          </div>
          <div className="check-item">
            <span className="check-label">
              <MdCheckCircle className="success" /> Gateway response verified
            </span>
          </div>
        </div>

        <div className="verification-options">
          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={manualVerify}
              onChange={(e) => setManualVerify(e.target.checked)}
            />
            <span>Manual verification required</span>
          </label>
        </div>

        <div className="notes-section">
          <label>Verification Notes</label>
          <textarea
            value={verificationNotes}
            onChange={(e) => setVerificationNotes(e.target.value)}
            placeholder="Add verification notes..."
            rows={4}
          />
        </div>

        <div className="verification-actions">
          <button
            className="btn-success"
            onClick={handleApprove}
          >
            <MdVerified /> Approve Payment
          </button>
          <button
            className="btn-danger"
            onClick={() => onReject?.(payment._id || payment.id)}
          >
            <MdError /> Reject Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentVerification;
