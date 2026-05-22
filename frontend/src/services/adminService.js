import { fetchApi } from './api';

export const getDashboardStats = () => fetchApi('/admin/dashboard');
export const getPendingRecipes = () => fetchApi('/admin/pending-recipes');
export const getAllAdminRecipes = () => fetchApi('/admin/all-recipes');
export const getAllUsers = () => fetchApi('/admin/all-users');
export const toggleTrending = (id) => fetchApi(`/admin/recipes/${id}/toggle-trending`, { method: 'PUT' });

