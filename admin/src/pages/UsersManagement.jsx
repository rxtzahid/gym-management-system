import React, { useState } from 'react';
import { MdPersonAdd, MdEdit, MdDelete } from 'react-icons/md';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);

  return (
    <div className="users-management-container">
      <div className="management-header">
        <h1>Users Management</h1>
        <button className="btn-primary">
          <MdPersonAdd /> Add New User
        </button>
      </div>
      <div className="table-container">
        <table className="management-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr><td colSpan="6" className="no-data">No users found</td></tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.role}</td>
                  <td><span className="badge">{user.status}</span></td>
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

export default UsersManagement;
