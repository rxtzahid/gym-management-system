import React from 'react';
import './Common.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About GymHub</h3>
          <p>Manage your fitness journey with ease using our comprehensive gym management system.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@gymhub.com</p>
          <p>Phone: +1-800-GYM-HELP</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 GymHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
