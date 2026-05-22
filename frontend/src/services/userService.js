import { fetchApi } from './api';

export const getUsers = () => fetchApi('/users');
export const getUser = (id) => fetchApi(`/users/${id}`);
export const updateUser = (id, user) => fetchApi(`/users/${id}`, { method: 'PUT', body: JSON.stringify(user) });
export const deleteUser = (id) => fetchApi(`/users/${id}`, { method: 'DELETE' });
