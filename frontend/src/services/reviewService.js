import { fetchApi } from './api';

export const getReviewsByRecipe = (recipeId) => fetchApi(`/reviews/recipe/${recipeId}`);
export const createReview = (review) => fetchApi('/reviews', { method: 'POST', body: JSON.stringify(review) });
export const deleteReview = (id) => fetchApi(`/reviews/${id}`, { method: 'DELETE' });
export const getAllReviews = () => fetchApi('/reviews');
