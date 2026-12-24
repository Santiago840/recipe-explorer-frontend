
import { Link } from 'react-router-dom';
import Navigation from '../Navigation/Navigation';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <Link
        className="header__logo"
        to="/"
        aria-label="Recipe Explorer, ir al inicio"
      >
        Recipe<span>Explorer</span>
      </Link>

      <Navigation />
    </header>
  );
}

export default Header;
