import React from 'react';
import './Common.css';

const LoadingSpinner = ({ size = 'medium' }) => {
  return (
    <div className="spinner-container">
      <div className={`spinner ${size}`} />
    </div>
  );
};

export default LoadingSpinner;
