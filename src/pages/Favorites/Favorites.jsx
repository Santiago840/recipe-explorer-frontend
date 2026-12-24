import RecipeList from '../../components/RecipeList/RecipeList';
import './Favorites.css';

function Favorites({ favorites, onToggleFavorite }) {
  return (
    <main className="favorites">
      <header className="favorites__header">
        <p className="favorites__eyebrow">
          TUS RECETAS GUARDADAS
        </p>

        <h1 className="favorites__title">
          Mis favoritos
        </h1>

        <p className="favorites__description">
          Aquí encontrarás todas las recetas que has guardado.
        </p>
      </header>

      {favorites.length > 0 ? (
        <RecipeList
          key={favorites.map((recipe) => recipe.idMeal).join('-')}
          recipes={favorites}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <section
          className="favorites__empty"
          aria-label="Lista de favoritos vacía"
        >
          <p>
            Todavía no tienes recetas favoritas.
          </p>

          <p>
            Explora nuestras recetas y guarda las que más te gusten.
          </p>
        </section>
      )}
    </main>
  );
}

export default Favorites;