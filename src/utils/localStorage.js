// LocalStorage utilities for favorites/watchlist
const FAVORITES_KEY = 'movie_browser_favorites';

export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites:', error);
    return [];
  }
};

export const addToFavorites = (movieId) => {
  try {
    const favorites = getFavorites();
    if (!favorites.includes(movieId)) {
      favorites.push(movieId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Error adding to favorites:', error);
  }
};

export const removeFromFavorites = (movieId) => {
  try {
    const favorites = getFavorites();
    const updated = favorites.filter((id) => id !== movieId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error removing from favorites:', error);
  }
};

export const isFavorite = (movieId) => {
  const favorites = getFavorites();
  return favorites.includes(movieId);
};

