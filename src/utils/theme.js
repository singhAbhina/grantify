// Theme utilities
const THEME_KEY = 'movie_browser_theme';

export const getTheme = () => {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return theme || 'dark';
  } catch (error) {
    return 'dark';
  }
};

export const setTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  } catch (error) {
    console.error('Error setting theme:', error);
  }
};

export const initTheme = () => {
  const theme = getTheme();
  setTheme(theme);
};

