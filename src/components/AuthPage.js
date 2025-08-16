import React from 'react';
import { DynamicWidget } from "@dynamic-labs/sdk-react-core";
import './AuthPage.css';

const AuthPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="logo">
            <div className="logo-icon">📋</div>
            <span className="logo-text">AssetPassport</span>
          </div>
        </div>
        
        <div className="auth-content">
          <div className="auth-hero">
            <h1>Real-World Asset Passports</h1>
            <p className="auth-subtitle">
              No tokens. No wallets. Just verified proof that your asset exists.
            </p>
          </div>
          
          <div className="auth-widget-container">
            <h2>Connect Your Wallet</h2>
            <p className="widget-description">
              Connect your wallet to access your asset management dashboard
            </p>
            <DynamicWidget />
          </div>
          
          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <span className="feature-text">Secure blockchain authentication</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🌊</span>
              <span className="feature-text">Powered by Flow blockchain</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span className="feature-text">No crypto knowledge needed</span>
            </div>
          </div>
        </div>
        
        <div className="auth-footer">
          <p>© 2024 Asset Passport • Powered by Flow, Walrus, and ENS</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;