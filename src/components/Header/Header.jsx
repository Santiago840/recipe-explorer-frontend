import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <Link className="header__logo" to="/">
        Recipe<span>Explorer</span>
      </Link>

      <nav className="header__navigation">
        <Link className="header__link" to="/">
          Inicio
        </Link>

        <Link className="header__link" to="/">
          Explorar
        </Link>

        <Link className="header__link" to="/favorites">
          Favoritos
        </Link>
      </nav>

      <button className="header__login-button" type="button">
        Iniciar sesión
      </button>
    </header>
  );
}

export default Header;
