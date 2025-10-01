import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const NavBar = ({ user, toggleLoginPopup, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollToVision = () => {
    navigate('/', { state: { scrollToVision: true } });
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="auth-buttons">
      <Link to="/" className={isActive('/')}>Home</Link>
      <a href="#vision-container" onClick={handleScrollToVision} className={isActive('/#vision-container')}>About Us</a>
      <Link to="/archive" className={isActive('/archive')}>Archive</Link>
      <Link to="/contact" className={isActive('/contact')}>Contact Us</Link>
      <Link to="/mylib" className={isActive('/mylib')}>My Library</Link>

      {user ? (
        <span>
          <span>{user.name}</span>
          <button onClick={onLogout} className="button-right">Logout</button>
        </span>
      ) : (
        <span>
          <button onClick={toggleLoginPopup} className="button-right">Login</button>
        </span>
      )}
    </nav>
  );
};

export default NavBar;