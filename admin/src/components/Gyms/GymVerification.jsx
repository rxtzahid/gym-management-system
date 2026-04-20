import React, { useState } from 'react';
import { MdCheckCircle, MdError, MdVerified } from 'react-icons/md';

const GymVerification = ({ gym = null, onVerify, onReject, onClose }) => {
  const [verificationNotes, setVerificationNotes] = useState('');
  const [docVerified, setDocVerified] = useState(false);

  const handleVerify = () => {
    onVerify?.({
      gymId: gym._id || gym.id,
      notes: verificationNotes,
    });
  };

  if (!gym) {
    return (
      <div className="verification-empty">
        <p>Select a gym to verify</p>
      </div>
    );
  }

  const documents = [
    { name: 'Business License', verified: false },
    { name: 'Trade License', verified: false },
    { name: 'Safety Certificate', verified: false },
    { name: 'Bank Details', verified: true },
    { name: 'Owner ID', verified: true },
  ];

  return (
    <div className="gym-verification-container">
      <div className="verification-header">
        <h3>Verify Gym: {gym.name}</h3>
        <button className="btn-close" onClick={onClose}>×</button>
      </div>

      <div className="verification-content">
        <div className="gym-info">
          <div className="info-group">
            <label>Gym Name</label>
            <p>{gym.name}</p>
          </div>
          <div className="info-group">
            <label>Owner</label>
            <p>{gym.owner?.firstName} {gym.owner?.lastName}</p>
          </div>
          <div className="info-group">
            <label>Email</label>
            <p>{gym.email}</p>
          </div>
          <div className="info-group">
            <label>Phone</label>
            <p>{gym.phone}</p>
          </div>
        </div>

        <div className="documents-section">
          <h4>Required Documents</h4>
          <div className="documents-list">
            {documents.map((doc, index) => (
              <div key={index} className={`document-item ${doc.verified ? 'verified' : 'pending'}`}>
                <span className="doc-name">{doc.name}</span>
                <span className="doc-status">
                  {doc.verified ? (
                    <>
                      <MdCheckCircle /> Verified
                    </>
                  ) : (
                    <>
                      <MdError /> Pending
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="verification-checklist">
          <h4>Verification Checklist</h4>
          <div className="checklist-items">
            <label className="checkbox-item">
              <input
                type="checkbox"
                checked={docVerified}
                onChange={(e) => setDocVerified(e.target.checked)}
              />
              <span>All documents verified and valid</span>
            </label>
          </div>
        </div>

        <div className="notes-section">
          <label>Verification Notes</label>
          <textarea
            value={verificationNotes}
            onChange={(e) => setVerificationNotes(e.target.value)}
            placeholder="Add any notes about the verification process..."
            rows={4}
          />
        </div>

        <div className="verification-actions">
          <button
            className="btn-success"
            onClick={handleVerify}
            disabled={!docVerified}
          >
            <MdVerified /> Approve & Verify
          </button>
          <button className="btn-danger" onClick={() => onReject?.(gym._id || gym.id)}>
            <MdError /> Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default GymVerification;
