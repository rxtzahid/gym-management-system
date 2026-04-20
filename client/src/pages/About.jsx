import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import './Pages.css';

const About = () => {
  return (
    <>
      <Navbar />
      <div className="page-container">
        <h1>About GymHub</h1>
        <p>GymHub is a comprehensive gym management system designed to help fitness businesses streamline their operations.</p>
        <p>With our platform, gym owners can manage memberships, track attendance, process payments, and analyze business metrics all in one place.</p>
      </div>
      <Footer />
    </>
  );
};

export default About;
