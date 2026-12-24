
import { BASE_URL, ERROR_MESSAGE } from './config';

function request(endpoint) {
  return fetch(`${BASE_URL}${endpoint}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(ERROR_MESSAGE);
      }

      return response.json();
    })
    .catch(() => {
      throw new Error(ERROR_MESSAGE);
    });
}

export function searchRecipes(query) {
  return request(`/search.php?s=${encodeURIComponent(query)}`)
    .then((data) => data.meals || []);
}

export function getRecipeById(id) {
  return request(`/lookup.php?i=${encodeURIComponent(id)}`)
    .then((data) => {
      if (!data.meals || !data.meals[0]) {
        throw new Error('Receta no encontrada.');
      }

      return data.meals[0];
    });
}

export function getCategories() {
  return request('/list.php?c=list')
    .then((data) => data.meals || []);
}

export function getRecipesByCategory(category) {
  return request(`/filter.php?c=${encodeURIComponent(category)}`)
    .then((data) => data.meals || []);
}
