import { Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <Link className="header__logo" to="/">
        Recipe<span>Explorer</span>
      </Link>

      <Navigation />

      <button className="header__login-button" type="button">
        Iniciar sesión
      </button>
    </header>
  );
}

export default Header;
