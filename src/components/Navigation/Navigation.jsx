import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Navigation.css';

function Navigation({ isMenuOpen, onCloseMenu, onOpenLoginModal }) {
  const location = useLocation();
  const { isLoggedIn, currentUser, logout } = useAuth();
  const isMainPage = location.pathname === '/';

  const handleSignInClick = () => {
    onOpenLoginModal();
    onCloseMenu();
  };

  const handleLogoutClick = () => {
    logout();
    onCloseMenu();
  };

  return (
    <nav className={`navigation ${isMenuOpen ? 'navigation_opened' : ''}`} aria-label="Main navigation">
      <ul className="navigation__list">
        <li className="navigation__item">
          <Link 
            to="/" 
            className={`navigation__link ${isMainPage ? 'navigation__link_active' : ''}`}
            aria-current={isMainPage ? 'page' : undefined}
            onClick={onCloseMenu}
          >
            Home
          </Link>
        </li>
        {isLoggedIn && (
          <li className="navigation__item">
            <Link 
              to="/saved-news" 
              className={`navigation__link ${!isMainPage ? 'navigation__link_active' : ''}`}
              aria-current={!isMainPage ? 'page' : undefined}
              onClick={onCloseMenu}
            >
              Saved articles
            </Link>
          </li>
        )}
        <li className="navigation__item">
          {isLoggedIn ? (
            <div className="navigation__user">
              <span className="navigation__username">{currentUser?.name}</span>
              <button 
                className="navigation__logout" 
                type="button"
                onClick={handleLogoutClick}
              >
                Sign out
              </button>
            </div>
          ) : (
            <button 
              className="navigation__sign-in" 
              type="button"
              onClick={handleSignInClick}
            >
              Sign in
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
