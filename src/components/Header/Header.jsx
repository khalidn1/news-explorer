import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isMainPage = location.pathname === '/';

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`header ${!isMainPage ? 'header_type_saved' : ''}`}>
      <div className="header__container">
        <Link to="/" className="header__logo">
          NewsExplorer
        </Link>
        <nav className={`header__nav ${isMenuOpen ? 'header__nav_opened' : ''}`} aria-label="Main navigation">
          <ul className="header__nav-list">
            <li className="header__nav-item">
              <Link 
                to="/" 
                className={`header__link ${isMainPage ? 'header__link_active' : ''}`}
                aria-current={isMainPage ? 'page' : undefined}
              >
                Home
              </Link>
            </li>
            <li className="header__nav-item">
              <Link 
                to="/saved-news" 
                className={`header__link ${!isMainPage ? 'header__link_active' : ''}`}
                aria-current={!isMainPage ? 'page' : undefined}
              >
                Saved articles
              </Link>
            </li>
            <li className="header__nav-item">
              <button className="header__sign-in" type="button">
                Sign in
              </button>
            </li>
          </ul>
        </nav>
        <button 
          className={`header__menu-btn ${isMenuOpen ? 'header__menu-btn_opened' : ''}`}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          type="button"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
