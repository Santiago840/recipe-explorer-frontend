
import { useState } from 'react';
import RecipeCard from '../RecipeCard/RecipeCard';
import './RecipeList.css';

function RecipeList({ recipes, favorites, onToggleFavorite }) {
  const [visibleCount, setVisibleCount] = useState(3);

  const visibleRecipes = recipes.slice(0, visibleCount);

  function handleShowMore() {
    setVisibleCount((currentCount) => currentCount + 3);
  }

  return (
    <>
      <section
        className="recipe-list"
        aria-label="Listado de recetas"
      >
        {visibleRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            isFavorite={favorites.some(
              (item) => item.idMeal === recipe.idMeal,
            )}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </section>

      {visibleCount < recipes.length && (
        <button
          className="recipe-list__more"
          type="button"
          onClick={handleShowMore}
        >
          Mostrar más
        </button>
      )}
    </>
  );
}

export default RecipeList;
