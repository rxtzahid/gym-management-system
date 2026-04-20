import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import './Pages.css';

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="home-container">
        <div className="hero-section">
          <h1>Welcome to GymHub</h1>
          <p>Your Complete Gym Management Solution</p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>

        <section className="features-section">
          <h2>Our Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Easy Registration</h3>
              <p>Register your gym in minutes and start managing members.</p>
            </div>
            <div className="feature-card">
              <h3>Membership Management</h3>
              <p>Create, track, and renew gym memberships effortlessly.</p>
            </div>
            <div className="feature-card">
              <h3>Payment Processing</h3>
              <p>Secure payment processing with multiple payment methods.</p>
            </div>
            <div className="feature-card">
              <h3>Attendance Tracking</h3>
              <p>Monitor member attendance and generate detailed reports.</p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Home;
