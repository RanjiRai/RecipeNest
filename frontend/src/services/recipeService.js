import { fetchApi } from './api';

export const getRecipes = (category) => {
  const url = category ? `/recipes?category=${category}` : '/recipes';
  return fetchApi(url);
};
export const getTrendingRecipes = () => fetchApi('/recipes/trending');
export const getRecipe = (id) => fetchApi(`/recipes/${id}`);
export const getRecipesByChef = (chefId) => fetchApi(`/recipes/chef/${chefId}`);
export const createRecipe = (recipe) => fetchApi('/recipes', { 
  method: 'POST', 
  body: recipe instanceof FormData ? recipe : JSON.stringify(recipe) 
});
export const updateRecipe = (id, recipe) => fetchApi(`/recipes/${id}`, { 
  method: 'PUT', 
  body: recipe instanceof FormData ? recipe : JSON.stringify(recipe) 
});
export const deleteRecipe = (id) => fetchApi(`/recipes/${id}`, { method: 'DELETE' });
export const approveRecipe = (id) => fetchApi(`/recipes/${id}/approve`, { method: 'PUT' });
export const rejectRecipe = (id) => fetchApi(`/recipes/${id}/reject`, { method: 'PUT' });
