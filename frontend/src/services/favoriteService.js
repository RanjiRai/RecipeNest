import { fetchApi } from './api';

export const getFavoritesByUser = (userId) => fetchApi(`/favorites/user/${userId}`);
export const createFavorite = (recipeId) => fetchApi('/favorites', { method: 'POST', body: JSON.stringify({ recipeId }) });
export const deleteFavorite = (id) => fetchApi(`/favorites/${id}`, { method: 'DELETE' });
