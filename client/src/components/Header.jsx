import { useEffect, useRef, useState } from 'react';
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
  const menuRef = useRef(null);

  const stored = getStoredUser();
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
  const isProfileActive =
    pathname === '/student/profile' || pathname === '/creator/profile';

  const navItems = !isLoggedIn
    ? [
        { label: 'Sign In', to: '/signin/student' },
        { label: 'Get Started', to: '/choose', primary: true },
      ]
    : isCreator
      ? []
      : [{ label: 'Events', to: '/student/home' }];
  const isNavCompact = navItems.length === 0;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!menuOpen) return;
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const homePath = isCreator ? '/creator/home' : isLoggedIn ? '/student/home' : '/';

  return (
    <header className={`topbar ${isCreator ? 'topbar-creator' : ''}`}>
      <Link className="brand" to={homePath}>
        <div className="mark" aria-hidden="true">
          <img src={huskyLogo} alt="HuskyHapps logo" className="logo-img" />
        </div>
        <div className="brand-text">
          <div className="name">HuskyHapps</div>
          <div className="tagline">Powered By APMC Alpha</div>
        </div>
      </Link>

      <div className={`nav-shell ${isNavCompact ? 'nav-shell-compact' : ''}`}>
        <nav className="nav">
          {navItems.map((item) => {
            const isActive = item.to && pathname.startsWith(item.to);
            const className = `nav-btn ${
              item.primary ? 'nav-btn-primary' : ''
            } ${isActive ? 'nav-btn-active' : ''}`;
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
          <div
            ref={menuRef}
            className={`user-chip dropdown ${isProfileActive ? 'user-chip-active' : ''}`}
          >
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
