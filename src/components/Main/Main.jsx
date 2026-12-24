import { useEffect, useState } from "react";
import {
  searchRecipes,
  getCategories,
  getRecipesByCategory,
} from "../../utils/api";
import RecipeList from "../RecipeList/RecipeList";
import "./Main.css";
import About from '../About/About';

function Main({ favorites, onToggleFavorite }) {
  const [query, setQuery] = useState("");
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

  function handleSearch(event) {
    event.preventDefault();

    if (!query.trim()) {
      setError("Escribe el nombre de una receta.");
      setRecipes([]);
      return;
    }

    setSelectedCategory("");
    setIsLoading(true);
    setError("");

    searchRecipes(query)
      .then((data) => {
        setRecipes(data);

        if (data.length === 0) {
          setError("No encontramos recetas con ese nombre.");
        }
      })
      .catch(() => {
        setError("Ocurrió un error al buscar recetas.");
      })
      .finally(() => setIsLoading(false));
  }

  function handleCategory(category) {
    setSelectedCategory(category);
    setQuery("");
    setIsLoading(true);
    setError("");

    getRecipesByCategory(category)
      .then((data) => {
        setRecipes(data);

        if (data.length === 0) {
          setError("No encontramos recetas en esta categoría.");
        }
      })
      .catch(() => {
        setError("No pudimos cargar las recetas.");
      })
      .finally(() => setIsLoading(false));
  }

  return (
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

        <form className="main__search" onSubmit={handleSearch}>
          <input
            className="main__search-input"
            type="search"
            placeholder="¿Qué te gustaría cocinar?"
            aria-label="Buscar recetas"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <button
            className="main__search-button"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Buscando..." : "Buscar recetas"}
          </button>
        </form>
      </section>

      <section className="main__recipes">
        <p className="main__eyebrow">EXPLORA POR TIPO DE COMIDA</p>
        <h2>Categorías</h2>

        <div className="main__categories">
          {categories.map((category) => (
            <button
              className={`main__category ${
                selectedCategory === category.strCategory
                  ? "main__category_active"
                  : ""
              }`}
              key={category.strCategory}
              type="button"
              onClick={() => handleCategory(category.strCategory)}
              disabled={isLoading}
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

        {isLoading && <p className="main__message">Cargando recetas...</p>}

        {error && <p className="main__message">{error}</p>}

        {!isLoading && recipes.length > 0 && (
          <RecipeList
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
  );
}

export default Main;
