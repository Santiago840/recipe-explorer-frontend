
import { NavLink } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navigation" aria-label="Navegación principal">
      <NavLink
        className="navigation__link"
        to="/"
        end
      >
        Inicio
      </NavLink>

      <NavLink
        className="navigation__link"
        to="/favorites"
      >
        Favoritos
      </NavLink>
    </nav>
  );
}

export default Navigation;
