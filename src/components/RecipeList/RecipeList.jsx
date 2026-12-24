
import RecipeCard from '../RecipeCard/RecipeCard';
import './RecipeList.css';

function RecipeList({ recipes, favorites, onToggleFavorite }) {
  return (
    <section
      className="recipe-list"
      aria-label="Listado de recetas"
    >
      {recipes.map((recipe) => (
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
  );
}

export default RecipeList;
