import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getTheme, setTheme } from '../utils/theme';
import './Header.css';

const Header = () => {
  const [theme, setThemeState] = useState(getTheme());

  useEffect(() => {
    setTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setThemeState(newTheme);
    setTheme(newTheme);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🎬</span>
          <span className="logo-text">Movie Browser</span>
        </Link>
        <div className="header-actions">
          <Link to="/favorites" className="favorites-link">
            Favorites
          </Link>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

