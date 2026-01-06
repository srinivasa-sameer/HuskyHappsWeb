import { Link, useLocation } from 'react-router-dom';
import huskyLogo from '../assets/husky-logo.png';
import './Header.css';

function Header() {
  const { pathname } = useLocation();
  const isStudentView = pathname.startsWith('/student');
  const isCreatorView = pathname.startsWith('/creator');
  const isLoggedIn = isStudentView || isCreatorView;

  const user = isStudentView
    ? {
        name: 'Joy Collins',
        initials: 'JC',
      }
    : isCreatorView
      ? {
          name: 'Husky Club',
          initials: 'HC',
          profilePath: '/creator/profile',
        }
      : null;

  const navItems = [
    { label: 'About Us', href: '#about' },
    { label: 'Find Tickets', href: '#tickets' },
    ...(!isLoggedIn
      ? [
          { label: 'Sign In', to: '/signin/student' },
          { label: 'Get Started', to: '/choose', primary: true },
        ]
      : []),
  ];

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
          <Link
            to={user.profilePath || '/student/profile'}
            className="user-chip"
            aria-label={user.name}
          >
            <span className="user-avatar">{user.initials}</span>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
