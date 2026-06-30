import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';
import NotificationBell from '../Notifications/NotificationBell';
import ProgressRing from '../UI/ProgressRing';
import Logo from '../UI/Logo';

const Navbar = ({ theme, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <Logo size="sm" />
      </Link>

      <div className="navbar-actions">
        {/* Progress Ring */}
        <ProgressRing />

        {/* Notification Bell */}
        <NotificationBell />

        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {user && (
          <div className="user-menu" ref={menuRef}>
            <button
              className="user-avatar-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="User menu"
            >
              <div className="user-avatar">{getInitials(user.name)}</div>
              <span className="user-name">{user.name}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                {menuOpen ? '▲' : '▼'}
              </span>
            </button>

            {menuOpen && (
              <div className="dropdown-menu">
                <div style={{ padding: '10px 14px 6px' }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)', color: 'var(--text-primary)' }}>
                    {user.name}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                    {user.email}
                  </div>
                </div>
                <div className="dropdown-divider" />
                <Link to="/profile" className="dropdown-item" onClick={() => setMenuOpen(false)}>
                  👤 My Profile
                </Link>
                <Link to="/dashboard" className="dropdown-item" onClick={() => setMenuOpen(false)}>
                  📋 Dashboard
                </Link>
                <div className="dropdown-divider" />
                <button className="dropdown-item danger" onClick={handleLogout}>
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
