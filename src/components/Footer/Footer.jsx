import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__copyright">
          © 2024 Supersite, Powered by News API
        </p>
        <nav className="footer__nav">
          <a 
            href="https://practicum.com" 
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Home
          </a>
          <a 
            href="https://practicum.com" 
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            TripleTen
          </a>
        </nav>
        <div className="footer__social">
          <a 
            href="https://github.com" 
            className="footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <div className="footer__social-icon footer__social-icon_github"></div>
          </a>
          <a 
            href="https://facebook.com" 
            className="footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <div className="footer__social-icon footer__social-icon_facebook"></div>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
