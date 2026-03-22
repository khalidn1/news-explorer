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
        <nav className={`header__nav ${isMenuOpen ? 'header__nav_opened' : ''}`}>
          <Link 
            to="/" 
            className={`header__link ${isMainPage ? 'header__link_active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/saved-news" 
            className={`header__link ${!isMainPage ? 'header__link_active' : ''}`}
          >
            Saved articles
          </Link>
          <button className="header__sign-in">
            Sign in
          </button>
        </nav>
        <button 
          className={`header__menu-btn ${isMenuOpen ? 'header__menu-btn_opened' : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
