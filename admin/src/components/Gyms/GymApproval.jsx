import React from 'react';
import { MdCheckCircle, MdCancel, MdInfo } from 'react-icons/md';

const GymApproval = ({ pendingGyms = [], onApprove, onReject, onViewDetails }) => {
  return (
    <div className="gym-approval-container">
      <h3>Pending Gym Approvals</h3>

      {pendingGyms.length > 0 ? (
        <div className="approval-queue">
          {pendingGyms.map((gym) => (
            <div key={gym._id || gym.id} className="approval-card">
              <div className="approval-header">
                <h4>{gym.name}</h4>
                <span className="status-badge pending">Pending Review</span>
              </div>

              <div className="approval-details">
                <div className="detail-row">
                  <span className="label">Owner:</span>
                  <span className="value">{gym.owner?.firstName} {gym.owner?.lastName}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Email:</span>
                  <span className="value">{gym.email}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Phone:</span>
                  <span className="value">{gym.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Location:</span>
                  <span className="value">{gym.address}, {gym.city}</span>
                </div>
              </div>

              <div className="approval-description">
                <p className="gym-description">{gym.description}</p>
              </div>

              <div className="approval-actions">
                <button
                  className="btn-info"
                  onClick={() => onViewDetails?.(gym)}
                >
                  <MdInfo /> View Details
                </button>
                <button
                  className="btn-success"
                  onClick={() => onApprove?.(gym._id || gym.id)}
                >
                  <MdCheckCircle /> Approve
                </button>
                <button
                  className="btn-danger"
                  onClick={() => onReject?.(gym._id || gym.id)}
                >
                  <MdCancel /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <MdCheckCircle size={48} />
          <p>No pending gym approvals</p>
        </div>
      )}
    </div>
  );
};

export default GymApproval;
