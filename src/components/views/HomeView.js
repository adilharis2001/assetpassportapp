import React from 'react';
import './HomeView.css';

const HomeView = () => {
  return (
    <div className="home-view">
      <div className="view-header">
        <h1>Dashboard Home</h1>
        <p className="view-subtitle">Welcome to Asset Passport - Your comprehensive asset management dashboard.</p>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-center">
          <div className="home-icon">🏠</div>
          <h2>Home Dashboard</h2>
          <p className="dashboard-description">
            This will display general metrics regarding the assets you have uploaded, including:
          </p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Portfolio Overview</h3>
            <p className="card-description">
              Total Portfolio Value (calculated NBV of all assets)
            </p>
            <div className="placeholder-content">
              <div className="placeholder-chart"></div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3>Asset Statistics</h3>
            <p className="card-description">
              Asset Count by Status: In-Service / Retired / Disposed
            </p>
            <div className="placeholder-content">
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">In-Service</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">Retired</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">Disposed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3>Performance Metrics</h3>
            <p className="card-description">
              Depreciation Performance Graph
            </p>
            <div className="placeholder-content">
              <div className="placeholder-chart"></div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3>Activity Feed</h3>
            <p className="card-description">
              Daily Activity Feed (chronological lifecycle events)
            </p>
            <div className="placeholder-content">
              <div className="activity-item">
                <span className="activity-dot"></span>
                <span className="activity-text">No recent activity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeView;