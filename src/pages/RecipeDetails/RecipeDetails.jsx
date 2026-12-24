
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRecipeById } from '../../utils/api';
import Preloader from '../../components/Preloader/Preloader';
import './RecipeDetails.css';

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    getRecipeById(id)
      .then((data) => {
        if (isActive) {
          setRecipe(data);
          setError('');
        }
      })
      .catch(() => {
        if (isActive) {
          setError('No pudimos cargar esta receta.');
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [id]);

  if (isLoading) {
    return <Preloader />;
  }

  if (error || !recipe) {
    return (
      <p className="recipe-details__message">
        {error || 'Receta no encontrada.'}
      </p>
    );
  }

  const ingredients = Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;

    return {
      ingredient: recipe[`strIngredient${number}`],
      measure: recipe[`strMeasure${number}`],
    };
  }).filter((item) => item.ingredient?.trim());

  return (
    <main className="recipe-details">
      <Link className="recipe-details__back" to="/">
        ← Volver a las recetas
      </Link>

      <div className="recipe-details__header">
        <img
          className="recipe-details__image"
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
        />

        <div className="recipe-details__intro">
          <p className="recipe-details__category">
            {recipe.strCategory}
          </p>

          <h1>{recipe.strMeal}</h1>

          <p>Cocina: {recipe.strArea}</p>
        </div>
      </div>

      <section className="recipe-details__section">
        <h2>Ingredientes</h2>

        <ul>
          {ingredients.map((item, index) => (
            <li key={`${item.ingredient}-${index}`}>
              {item.measure} {item.ingredient}
            </li>
          ))}
        </ul>
      </section>

      <section className="recipe-details__section">
        <h2>Preparación</h2>
        <p className="recipe-details__instructions">
          {recipe.strInstructions}
        </p>
      </section>
    </main>
  );
}

export default RecipeDetails;
