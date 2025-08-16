import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-text">© 2024 Asset Passport</span>
          <span className="footer-separator">•</span>
          <span className="footer-text">Powered by Flow, Walrus, and ENS</span>
        </div>
        <div className="footer-right">
          <span className="footer-text">Built for Web3 without the complexity</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;