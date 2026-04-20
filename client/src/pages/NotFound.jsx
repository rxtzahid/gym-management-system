import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import './Pages.css';

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="not-found-container">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/" className="btn-primary">Go Back Home</a>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
