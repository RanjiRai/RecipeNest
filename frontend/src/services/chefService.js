import { fetchApi } from './api';

export const getChefs = () => fetchApi('/chefs');
export const getChef = (id) => fetchApi(`/chefs/${id}`);
export const getChefRecipes = (id) => fetchApi(`/chefs/${id}/recipes`); // Public: Approved only
export const getMyChefRecipes = (id) => fetchApi(`/chefs/${id}/my-recipes`); // Auth: All statuses

