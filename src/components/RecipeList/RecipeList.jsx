
import RecipeCard from '../RecipeCard/RecipeCard';
import './RecipeList.css';

function RecipeList({ recipes, favorites, onToggleFavorite }) {
  return (
    <div className="recipe-list">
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
    </div>
  );
}

export default RecipeList;
