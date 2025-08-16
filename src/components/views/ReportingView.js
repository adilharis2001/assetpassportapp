import React from 'react';
import './PlaceholderView.css';

const ReportingView = () => {
  return (
    <div className="placeholder-view">
      <div className="view-header">
        <h1>Reporting</h1>
        <p className="view-subtitle">Analytics, reporting, and timeline simulation</p>
      </div>

      <div className="placeholder-content">
        <div className="placeholder-icon">📊</div>
        <h2>Analytics & Reporting</h2>
        <p>This view will include:</p>
        <ul className="feature-list">
          <li>Portfolio performance analytics</li>
          <li>Timeline simulation with date scrubber</li>
          <li>Depreciation analysis and trends</li>
          <li>Export capabilities (PDF, CSV)</li>
          <li>Tax-ready depreciation schedules</li>
        </ul>
      </div>
    </div>
  );
};

export default ReportingView;