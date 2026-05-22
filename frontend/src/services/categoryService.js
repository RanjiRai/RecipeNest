import { fetchApi } from './api';

export const getCategories = () => fetchApi('/categories');
export const createCategory = (category) => fetchApi('/categories', { method: 'POST', body: JSON.stringify(category) });
export const updateCategory = (id, category) => fetchApi(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(category) });
export const deleteCategory = (id) => fetchApi(`/categories/${id}`, { method: 'DELETE' });
