import React, { useState } from 'react';
import { MdFitnessCenter, MdAdd, MdEdit, MdDelete } from 'react-icons/md';

const GymsManagement = () => {
  const [gyms, setGyms] = useState([]);

  return (
    <div className="gyms-management-container">
      <div className="management-header">
        <h1><MdFitnessCenter /> Gyms Management</h1>
        <button className="btn-primary">
          <MdAdd /> Add New Gym
        </button>
      </div>
      <div className="table-container">
        <table className="management-table">
          <thead>
            <tr>
              <th>Gym Name</th>
              <th>Location</th>
              <th>Owner</th>
              <th>Members</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {gyms.length === 0 ? (
              <tr><td colSpan="6" className="no-data">No gyms found</td></tr>
            ) : (
              gyms.map((gym) => (
                <tr key={gym.id}>
                  <td>{gym.name}</td>
                  <td>{gym.location}</td>
                  <td>{gym.owner}</td>
                  <td>{gym.members}</td>
                  <td><span className="badge">{gym.status}</span></td>
                  <td>
                    <button className="btn-icon"><MdEdit /></button>
                    <button className="btn-icon"><MdDelete /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GymsManagement;
