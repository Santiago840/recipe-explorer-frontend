
import { Link } from 'react-router-dom';
import './RecipeCard.css';

function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <article className="recipe-card">
      <Link
        className="recipe-card__link"
        to={`/recipe/${recipe.idMeal}`}
      >
        <img
          className="recipe-card__image"
          src={recipe.strMealThumb}
          alt={`Preparación de ${recipe.strMeal}`}
          loading="lazy"
          decoding="async"
        />

        <div className="recipe-card__content">
          <p className="recipe-card__category">
            {recipe.strCategory || 'Receta'}
          </p>

          <h3 className="recipe-card__title">
            {recipe.strMeal}
          </h3>

          <p className="recipe-card__area">
            {recipe.strArea || 'Descubre esta receta'}
          </p>
        </div>
      </Link>

      <button
        className={`recipe-card__favorite ${
          isFavorite ? 'recipe-card__favorite--active' : ''
        }`}
        type="button"
        onClick={() => onToggleFavorite(recipe)}
        aria-label={
          isFavorite
            ? `Quitar ${recipe.strMeal} de favoritos`
            : `Agregar ${recipe.strMeal} a favoritos`
        }
        aria-pressed={isFavorite}
      >
        {isFavorite ? '♥' : '♡'}
      </button>
    </article>
  );
}

export default RecipeCard;
