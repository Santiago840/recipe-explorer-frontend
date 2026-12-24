const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

const ERROR_MESSAGE =
  'Lo sentimos, algo ha salido mal durante la solicitud. Es posible que haya un problema de conexión o que el servidor no funcione. Por favor, inténtalo más tarde.';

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
