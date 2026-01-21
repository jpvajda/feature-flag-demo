import React from 'react';
import '../styles.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Products</h3>
          <a href="#products" className="footer-link">Feature Flags</a>
          <a href="#products" className="footer-link">A/B Testing</a>
          <a href="#products" className="footer-link">Experimentation</a>
        </div>
        <div className="footer-section">
          <h3>Resources</h3>
          <a href="#docs" className="footer-link">Documentation</a>
          <a href="#docs" className="footer-link">API Reference</a>
          <a href="#docs" className="footer-link">Guides</a>
        </div>
        <div className="footer-section">
          <h3>Company</h3>
          <a href="#about" className="footer-link">About Us</a>
          <a href="#careers" className="footer-link">Careers</a>
          <a href="#contact" className="footer-link">Contact</a>
        </div>
        <div className="footer-section">
          <h3>Legal</h3>
          <a href="#privacy" className="footer-link">Privacy Policy</a>
          <a href="#terms" className="footer-link">Terms of Service</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Flags4Sale. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
