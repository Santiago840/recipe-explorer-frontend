import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getRecipeById } from "../../utils/api";
import Preloader from "../../components/Preloader/Preloader";
import "./RecipeDetails.css";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loadingId, setLoadingId] = useState(id);
  const isLoading = loadingId !== id;
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    getRecipeById(id)
      .then((data) => {
        if (isActive) {
          setRecipe(data);
          setError("");
        }
      })
      .catch(() => {
        if (isActive) {
          setRecipe(null);
          setError("No pudimos cargar esta receta.");
        }
      })
      .finally(() => {
        if (isActive) {
          setLoadingId(id);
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
      <main className="recipe-details">
        <p className="recipe-details__message" role="alert">
          {error || "Receta no encontrada."}
        </p>
        <Link className="recipe-details__back" to="/">
          ← Volver a las recetas
        </Link>
      </main>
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
          alt={`Preparación de ${recipe.strMeal}`}
          loading="eager"
          decoding="async"
        />

        <div className="recipe-details__intro">
          <p className="recipe-details__category">
            {recipe.strCategory || "Receta"}
          </p>

          <h1>{recipe.strMeal}</h1>

          <p>Cocina: {recipe.strArea || "No especificada"}</p>
        </div>
      </div>

      <section
        className="recipe-details__section"
        aria-labelledby="recipe-ingredients"
      >
        <h2 id="recipe-ingredients">Ingredientes</h2>

        {ingredients.length > 0 ? (
          <ul>
            {ingredients.map((item, index) => (
              <li key={`${item.ingredient}-${index}`}>
                {item.measure?.trim()} {item.ingredient}
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay ingredientes disponibles.</p>
        )}
      </section>

      <section
        className="recipe-details__section"
        aria-labelledby="recipe-instructions"
      >
        <h2 id="recipe-instructions">Preparación</h2>

        <p className="recipe-details__instructions">
          {recipe.strInstructions || "No hay instrucciones disponibles."}
        </p>
      </section>

      {recipe.strYoutube && (
        <a
          className="recipe-details__video"
          href={recipe.strYoutube}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver video de preparación
        </a>
      )}
    </main>
  );
}

export default RecipeDetails;
