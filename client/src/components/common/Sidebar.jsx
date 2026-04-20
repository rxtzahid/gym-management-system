import React from 'react';
import './Common.css';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`sidebar ${isOpen ? 'active' : ''}`}>
        <button className="close-btn" onClick={onClose}>×</button>
        <ul className="sidebar-menu">
          <li><a href="/dashboard">Dashboard</a></li>
          <li><a href="/profile">Profile</a></li>
          <li><a href="/memberships">Memberships</a></li>
          <li><a href="/payments">Payments</a></li>
          <li><a href="/logout">Logout</a></li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
