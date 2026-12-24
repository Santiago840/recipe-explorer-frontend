import { useEffect, useState } from "react";
import {
  searchRecipes,
  getCategories,
  getRecipesByCategory,
} from "../../utils/api";
import RecipeList from "../RecipeList/RecipeList";
import Preloader from "../Preloader/Preloader";
import SearchForm from "../SearchForm/SearchForm";
import About from "../About/About";
import "./Main.css";

function Main({ favorites, onToggleFavorite }) {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch(() => setError("No pudimos cargar las categorías."));
  }, []);

  function handleSearch(query) {
    setIsLoading(true);
    setError("");
    setSelectedCategory("");

    searchRecipes(query)
      .then((data) => {
        setRecipes(data);

        if (data.length === 0) {
          setError("No se ha encontrado nada.");
        }
      })
      .catch((err) => {
        setRecipes([]);
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  function handleCategory(category) {
    setSelectedCategory(category);
    setIsLoading(true);
    setError("");

    getRecipesByCategory(category)
      .then((data) => {
        setRecipes(data);

        if (data.length === 0) {
          setError("No se ha encontrado nada.");
        }
      })
      .catch((err) => {
        setRecipes([]);
        setError(err.message);
      })
      .finally(() => setIsLoading(false));
  }

  return (
    <>
      <main className="main">
        <section className="main__hero">
          <p className="main__eyebrow">COCINA · DESCUBRE · DISFRUTA</p>

          <h1 className="main__title">
            Encuentra tu próxima
            <span> receta favorita</span>
          </h1>

          <p className="main__description">
            Explora deliciosas recetas, descubre nuevos sabores y encuentra
            inspiración para cocinar todos los días.
          </p>

          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        </section>

        <section className="main__recipes">
          <p className="main__eyebrow">EXPLORA POR TIPO DE COMIDA</p>
          <h2>Categorías</h2>

          <div className="main__categories">
            {categories.map((category) => (
              <button
                className={`main__category ${
                  selectedCategory === category.strCategory
                    ? "main__category--active"
                    : ""
                }`}
                key={category.strCategory}
                type="button"
                onClick={() => handleCategory(category.strCategory)}
                disabled={isLoading}
                aria-pressed={selectedCategory === category.strCategory}
              >
                {category.strCategory}
              </button>
            ))}
          </div>

          <div className="main__recipes-heading">
            <div>
              <p className="main__eyebrow">INSPIRACIÓN PARA TI</p>
              <h2>{selectedCategory || "Descubre nuevas recetas"}</h2>
            </div>
          </div>

          {isLoading && <Preloader />}

          {error && <p className="main__message">{error}</p>}

          {!isLoading && recipes.length > 0 && (
            <RecipeList
              key={`${selectedCategory}-${recipes.map((recipe) => recipe.idMeal).join("-")}`}
              recipes={recipes}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
            />
          )}

          {!isLoading && !error && recipes.length === 0 && (
            <p className="main__message">
              Busca una receta o selecciona una categoría.
            </p>
          )}
        </section>
      </main>

      <About />
    </>
  );
}

export default Main;
