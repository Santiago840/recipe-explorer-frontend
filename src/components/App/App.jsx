
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../Header/Header';
import Main from '../Main/Main';
import RecipeDetails from '../../pages/RecipeDetails/RecipeDetails';
import Favorites from '../../pages/Favorites/Favorites';
import Footer from '../Footer/Footer';
import NotFound from '../../pages/NotFound/NotFound';
import './App.css';

function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem('recipeFavorites');
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(recipe) {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some(
        (item) => item.idMeal === recipe.idMeal,
      );

      if (exists) {
        return currentFavorites.filter(
          (item) => item.idMeal !== recipe.idMeal,
        );
      }

      return [...currentFavorites, recipe];
    });
  }

  return (
    <div className="app">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Main
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route
          path="/recipe/:id"
          element={<RecipeDetails />}
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
