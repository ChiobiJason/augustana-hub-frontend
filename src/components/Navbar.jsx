import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

/**
 * Navbar Component - Top navigation bar with links to main pages
 */
const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <img 
            src="/images/logo/AugHub Logo.png" 
            alt="Aughub Logo" 
            className="navbar-logo"
          />
          <span className="navbar-brand-text">Aughub</span>
        </Link>
        
        <nav className="navbar-links">
          <Link
            to="/explore"
            className={`navbar-link ${isActive('/explore') ? 'navbar-link-active' : ''}`}
          >
            <span className="navbar-link-text-desktop">Explore Students</span>
            <span className="navbar-link-text-mobile">Explore</span>
          </Link>
          <Link
            to="/register"
            className={`navbar-link navbar-link-button ${isActive('/register') ? 'navbar-link-button-active' : ''}`}
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

