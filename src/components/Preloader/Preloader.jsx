
import './Preloader.css';

function Preloader() {
  return (
    <div
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label="Cargando recetas"
    >
      <div className="preloader__spinner" aria-hidden="true" />
      <p className="preloader__text">Buscando recetas...</p>
    </div>
  );
}

export default Preloader;
