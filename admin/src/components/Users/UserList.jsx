import React, { useState } from 'react';
import { MdEdit, MdDelete, MdToggleOff, MdToggleOn } from 'react-icons/md';

const UserList = ({ users = [], onEdit, onDelete, onToggleStatus }) => {
  const [selectedUsers, setSelectedUsers] = useState([]);

  const handleSelectUser = (userId) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(users.map((user) => user._id || user.id));
    }
  };

  return (
    <div className="user-list-container">
      <div className="list-header">
        <h3>Users List</h3>
        <div className="list-info">
          {selectedUsers.length > 0 && (
            <span className="selected-count">
              {selectedUsers.length} selected
            </span>
          )}
        </div>
      </div>

      <div className="table-responsive">
        <table className="users-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={
                    users.length > 0 &&
                    selectedUsers.length === users.length
                  }
                  onChange={handleSelectAll}
                />
              </th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id || user.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user._id || user.id)}
                      onChange={() =>
                        handleSelectUser(user._id || user.id)
                      }
                    />
                  </td>
                  <td>
                    {user.firstName} {user.lastName}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        user.isActive ? 'active' : 'inactive'
                      }`}
                    >
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon edit"
                        onClick={() => onEdit?.(user)}
                        title="Edit User"
                      >
                        <MdEdit />
                      </button>
                      <button
                        className="btn-icon toggle"
                        onClick={() =>
                          onToggleStatus?.(user._id || user.id)
                        }
                        title={
                          user.isActive
                            ? 'Deactivate User'
                            : 'Activate User'
                        }
                      >
                        {user.isActive ? <MdToggleOn /> : <MdToggleOff />}
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() =>
                          onDelete?.(user._id || user.id)
                        }
                        title="Delete User"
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
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
