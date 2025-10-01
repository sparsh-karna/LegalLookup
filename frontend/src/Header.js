// src/components/Header.js
import React from 'react';
import './Header.css';

const Header = () => (
  <header className="headr">
    <div className="header-content">
      <div className="loggo">
        <img src="/path_to_logo.png" alt="Logo" />
      </div>
      <div className="title">
        <h1>Supreme Court of India</h1>
      </div>
      <div className="subtitle">
        <p>Government of India</p>
      </div>
    </div>
  </header>
);

export default Header;
