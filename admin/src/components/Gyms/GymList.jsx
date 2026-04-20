import React, { useState } from 'react';
import { MdEdit, MdDelete, MdVisibility, MdToggleOff, MdToggleOn } from 'react-icons/md';

const GymList = ({ gyms = [], onEdit, onDelete, onToggleStatus, onView }) => {
  const [selectedGyms, setSelectedGyms] = useState([]);

  const handleSelectGym = (gymId) => {
    setSelectedGyms((prev) =>
      prev.includes(gymId) ? prev.filter((id) => id !== gymId) : [...prev, gymId]
    );
  };

  const handleSelectAll = () => {
    if (selectedGyms.length === gyms.length) {
      setSelectedGyms([]);
    } else {
      setSelectedGyms(gyms.map((gym) => gym._id || gym.id));
    }
  };

  return (
    <div className="gym-list-container">
      <div className="list-header">
        <h3>Gym Listings</h3>
        <div className="list-info">
          {selectedGyms.length > 0 && (
            <span className="selected-count">{selectedGyms.length} selected</span>
          )}
        </div>
      </div>

      <div className="table-responsive">
        <table className="gyms-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={gyms.length > 0 && selectedGyms.length === gyms.length}
                  onChange={handleSelectAll}
                />
              </th>
              <th>Gym Name</th>
              <th>Location</th>
              <th>Owner</th>
              <th>Members</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {gyms.length > 0 ? (
              gyms.map((gym) => (
                <tr key={gym._id || gym.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedGyms.includes(gym._id || gym.id)}
                      onChange={() => handleSelectGym(gym._id || gym.id)}
                    />
                  </td>
                  <td className="gym-name">{gym.name}</td>
                  <td>{gym.city}, {gym.state}</td>
                  <td>{gym.owner?.firstName} {gym.owner?.lastName}</td>
                  <td>{gym.totalMembers || 0}</td>
                  <td>
                    <span className={`status-badge ${gym.isActive ? 'active' : 'inactive'}`}>
                      {gym.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon view"
                        onClick={() => onView?.(gym)}
                        title="View Details"
                      >
                        <MdVisibility />
                      </button>
                      <button
                        className="btn-icon edit"
                        onClick={() => onEdit?.(gym)}
                        title="Edit Gym"
                      >
                        <MdEdit />
                      </button>
                      <button
                        className="btn-icon toggle"
                        onClick={() => onToggleStatus?.(gym._id || gym.id)}
                        title={gym.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {gym.isActive ? <MdToggleOn /> : <MdToggleOff />}
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() => onDelete?.(gym._id || gym.id)}
                        title="Delete Gym"
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center empty-state">
                  No gyms found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GymList;
