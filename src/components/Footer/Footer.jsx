
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <Link
          className="footer__logo"
          to="/"
          aria-label="Recipe Explorer, ir al inicio"
        >
          Recipe<span>Explorer</span>
        </Link>

        <p className="footer__description">
          Descubre nuevas recetas y disfruta cocinando
          todos los días.
        </p>

        <nav
          className="footer__navigation"
          aria-label="Navegación del pie de página"
        >
          <Link to="/">Inicio</Link>
          <Link to="/favorites">Favoritos</Link>
        </nav>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Recipe Explorer.</p>
        <p>Desarrollado como proyecto final de TripleTen.</p>
      </div>
    </footer>
  );
}

export default Footer;
