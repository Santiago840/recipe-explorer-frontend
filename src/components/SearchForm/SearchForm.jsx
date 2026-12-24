
import { useState } from 'react';
import './SearchForm.css';

function SearchForm({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) {
      return;
    }

    onSearch(searchQuery);
  }

  return (
    <form
      className="search-form"
      onSubmit={handleSubmit}
      aria-busy={isLoading}
    >
      <label className="search-form__label" htmlFor="recipe-search">
        Buscar recetas
      </label>

      <input
        className="search-form__input"
        id="recipe-search"
        name="query"
        type="search"
        placeholder="Busca una receta o ingrediente..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        required
      />

      <button
        className="search-form__button"
        type="submit"
        disabled={isLoading || !query.trim()}
      >
        {isLoading ? 'Buscando...' : 'Buscar'}
      </button>
    </form>
  );
}

export default SearchForm;