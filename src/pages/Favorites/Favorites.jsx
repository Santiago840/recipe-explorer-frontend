
import RecipeList from '../../components/RecipeList/RecipeList';
import './Favorites.css';

function Favorites({ favorites, onToggleFavorite }) {
  return (
    <main className="favorites">
      <p className="favorites__eyebrow">TUS RECETAS GUARDADAS</p>

      <h1 className="favorites__title">Mis favoritos</h1>

      {favorites.length > 0 ? (
        <RecipeList
          recipes={favorites}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <p className="favorites__empty">
          Todavía no tienes recetas favoritas.
          Explora nuestras recetas y guarda las que más te gusten.
        </p>
      )}
    </main>
  );
}

export default Favorites;
