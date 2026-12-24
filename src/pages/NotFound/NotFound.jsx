
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>

      <h1 className="not-found__title">
        ¡Ups! Esta receta no existe.
      </h1>

      <p className="not-found__description">
        Parece que la página que buscas no está disponible.
        ¡Regresa y descubre algo delicioso!
      </p>

      <Link className="not-found__button" to="/">
        Volver al inicio
      </Link>
    </main>
  );
}

export default NotFound;
