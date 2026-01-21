import React from 'react';
import Logo from './Logo';
import '../styles.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Logo />
        <nav className="header-nav">
          <a href="#products" className="nav-link">Products</a>
          <a href="#docs" className="nav-link">Docs</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#careers" className="nav-link">Careers</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
