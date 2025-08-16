import React from 'react';
import './PlaceholderView.css';

const RegisterView = () => {
  return (
    <div className="placeholder-view">
      <div className="view-header">
        <h1>Register New Asset</h1>
        <p className="view-subtitle">Register new assets individually or in bulk</p>
      </div>

      <div className="placeholder-content">
        <div className="placeholder-icon">➕</div>
        <h2>Asset Registration</h2>
        <p>This view will include:</p>
        <ul className="feature-list">
          <li>Manual asset registration form</li>
          <li>Document upload for receipts and photos</li>
          <li>Bulk CSV upload functionality</li>
          <li>Asset validation and preview</li>
        </ul>
      </div>
    </div>
  );
};

export default RegisterView;