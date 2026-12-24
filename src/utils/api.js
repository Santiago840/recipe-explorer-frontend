
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

function request(endpoint) {
  return fetch(`${BASE_URL}${endpoint}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Error al conectar con el servidor de recetas.');
      }

      return response.json();
    })
    .catch((error) => {
      if (error instanceof SyntaxError) {
        throw new Error('El servidor devolvió una respuesta no válida.');
      }

      if (error instanceof TypeError) {
        throw new Error('No pudimos conectar con el servidor. Revisa tu conexión.');
      }

      throw error;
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
