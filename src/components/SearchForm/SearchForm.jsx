import { useState } from 'react';
import './SearchForm.css';

function SearchForm({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!query.trim()) {
      return;
    }

    onSearch(query.trim());
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-form__input"
        type="text"
        placeholder="Busca una receta o ingrediente..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <button
        className="search-form__button"
        type="submit"
        disabled={isLoading || !query.trim()}
      >
        Buscar
      </button>
    </form>
  );
}

export default SearchForm;