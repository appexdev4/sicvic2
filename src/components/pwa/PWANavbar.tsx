import { Link, useLocation } from 'react-router-dom';
import { usePWA } from '../../contexts/PWAContext';

const PWANavbar = () => {
  const location = useLocation();
  const { userStatus } = usePWA();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="pwa-navbar">
      <div className="pwa-navbar-container">
        <Link to="/pwa/dashboard" className="pwa-logo">
          <span className="pwa-logo-text">App Citoyenne</span>
        </Link>
        
        <div className="pwa-nav-links">
          <Link 
            to="/pwa/dashboard" 
            className={`pwa-nav-link ${isActive('/pwa/dashboard') || isActive('/pwa') ? 'active' : ''}`}
          >
            🏠 Accueil
          </Link>
          <Link 
            to="/pwa/engagement" 
            className={`pwa-nav-link ${isActive('/pwa/engagement') ? 'active' : ''}`}
          >
            🤝 Engagement
          </Link>
          <Link 
            to="/pwa/actions-locales" 
            className={`pwa-nav-link ${isActive('/pwa/actions-locales') ? 'active' : ''}`}
          >
            📍 Actions
          </Link>
          <Link 
            to="/pwa/partage" 
            className={`pwa-nav-link ${isActive('/pwa/partage') ? 'active' : ''}`}
          >
            📢 Partager
          </Link>
        </div>

        {userStatus && (
          <div className="pwa-user-status">
            <span className="pwa-status-badge">{userStatus.role}</span>
          </div>
        )}
      </div>
    </nav>
  );
};

export default PWANavbar;

