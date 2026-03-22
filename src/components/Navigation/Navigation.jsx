import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

function Navigation({ isMenuOpen, onCloseMenu, onOpenLoginModal }) {
  const location = useLocation();
  const isMainPage = location.pathname === '/';

  const handleSignInClick = () => {
    onOpenLoginModal();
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
        <li className="navigation__item">
          <button 
            className="navigation__sign-in" 
            type="button"
            onClick={handleSignInClick}
          >
            Sign in
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
