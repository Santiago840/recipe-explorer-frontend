
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export function searchRecipes(query) {
  return fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('No se pudieron obtener las recetas');
      }

      return response.json();
    })
    .then((data) => data.meals || []);
}


export function getRecipeById(id) {
  return fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('No se pudo obtener la receta');
      }

      return response.json();
    })
    .then((data) => {
      if (!data.meals) {
        throw new Error('Receta no encontrada');
      }

      return data.meals[0];
    });
}

export function getCategories() {
  return fetch(`${BASE_URL}/list.php?c=list`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('No se pudieron obtener las categorías');
      }

      return response.json();
    })
    .then((data) => data.meals || []);
}

export function getRecipesByCategory(category) {
  return fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error('No se pudieron obtener las recetas');
      }

      return response.json();
    })
    .then((data) => data.meals || []);
}
