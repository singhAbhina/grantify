import { useState, useEffect } from 'react';
import { getMovieDetails } from '../api/tmdb';
import { getFavorites } from '../utils/localStorage';
import MovieGrid from '../components/MovieGrid';
import './Favorites.css';

const Favorites = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const favoriteIds = getFavorites();

      if (favoriteIds.length === 0) {
        setMovies([]);
        setLoading(false);
        return;
      }

      const moviePromises = favoriteIds.map((id) => getMovieDetails(id));
      const movieData = await Promise.all(moviePromises);
      setMovies(movieData);
    } catch (err) {
      setError('Failed to load favorites');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="favorites-page">
        <div className="favorites-container">
          <h1 className="page-title">My Favorites</h1>
          <MovieGrid movies={[]} loading={true} />
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="favorites-container">
        <h1 className="page-title">My Favorites</h1>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={loadFavorites} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        {movies.length === 0 && !error ? (
          <div className="no-favorites">
            <p>You haven't added any favorites yet.</p>
            <p>Start browsing movies and add them to your favorites!</p>
          </div>
        ) : (
          <>
            <MovieGrid movies={movies} loading={false} />
            <div className="favorites-info">
              <p>You have {movies.length} favorite{movies.length !== 1 ? 's' : ''}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Favorites;

