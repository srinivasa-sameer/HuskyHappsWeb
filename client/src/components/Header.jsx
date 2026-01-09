import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import huskyLogo from '../assets/husky-logo.png';
import './Header.css';
import { getStoredUser } from '../lib/api.js';

function initialsFor(name = '') {
  const parts = name.split(' ').filter(Boolean);
  if (!parts.length) return '?';
  return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const stored = getStoredUser();
  const isStudentView = pathname.startsWith('/student');
  const isCreatorView = pathname.startsWith('/creator');
  const isLoggedIn = !!stored;
  const isCreator = stored?.role === 'creator' || isCreatorView;

  const user = isLoggedIn && stored
    ? {
        name: stored.name,
        initials: initialsFor(stored.name || stored.email),
        avatarUrl: stored.avatarUrl,
        profilePath: isCreator ? '/creator/home' : '/student/profile',
        isCreator,
      }
    : null;

  const navItems = !isLoggedIn
    ? [
        { label: 'Sign In', to: '/signin/student' },
        { label: 'Get Started', to: '/choose', primary: true },
      ]
    : [];

  return (
    <header className="topbar">
      <div className="brand">
        <div className="mark" aria-hidden="true">
          <img src={huskyLogo} alt="HuskyHapps logo" className="logo-img" />
        </div>
        <div className="brand-text">
          <div className="name">HuskyHapps</div>
          <div className="tagline">Powered By APMC Alpha</div>
        </div>
      </div>

      <div className="nav-shell">
        <nav className="nav">
          {navItems.map((item) => {
            const className = `nav-btn ${
              item.primary ? 'nav-btn-primary' : ''
            }`;
            return item.to ? (
              <Link key={item.label} to={item.to} className={className}>
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className={className}>
                {item.label}
              </a>
            );
          })}
        </nav>
        {user && (
          <div className="user-chip dropdown">
            <button
              type="button"
              className="user-trigger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={user.name}
            >
              {user.avatarUrl ? (
                <span className="user-avatar img-avatar">
                  <img src={user.avatarUrl} alt={user.name} />
                </span>
              ) : (
                <span className="user-avatar">{user.initials}</span>
              )}
            </button>
            {menuOpen && (
              <div className="user-menu">
                {!user.isCreator && (
                  <Link to={user.profilePath || '/student/profile'} onClick={() => setMenuOpen(false)}>
                    Profile
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    setMenuOpen(false);
                    navigate('/signin/student');
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
