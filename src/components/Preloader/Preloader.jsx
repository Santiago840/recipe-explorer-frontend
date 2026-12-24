import './Preloader.css';

function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader__spinner"></div>
      <p className="preloader__text">Buscando recetas...</p>
    </div>
  );
}

export default Preloader;