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
          <svg className="navbar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          <span className="navbar-brand-text">Augustana Hub</span>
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

