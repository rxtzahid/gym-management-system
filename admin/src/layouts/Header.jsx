import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MdLogout, MdNotifications, MdPerson } from 'react-icons/md';
import './Header.css';

const Header = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('adminUser');
    window.location.href = '/admin/login';
  };

  return (
    <header className="admin-header">
      <div className="header-container">
        <div className="header-brand">
          <h1>Gym Admin Panel</h1>
        </div>
        <div className="header-actions">
          <button className="notification-btn">
            <MdNotifications size={24} />
            <span className="badge">3</span>
          </button>
          <div className="profile-menu">
            <button 
              className="profile-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <MdPerson size={24} />
            </button>
            {showProfileMenu && (
              <div className="profile-dropdown">
                <Link to="/profile">My Profile</Link>
                <button onClick={handleLogout}>
                  <MdLogout /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
