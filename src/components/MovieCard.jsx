import { Link } from 'react-router-dom';
import { getImageUrl } from '../api/tmdb';
import { isFavorite, addToFavorites, removeFromFavorites } from '../utils/localStorage';
import { useState } from 'react';

const MovieCard = ({ movie }) => {
  const [isFav, setIsFav] = useState(isFavorite(movie.id));

  const handleFavoriteToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFav) {
      removeFromFavorites(movie.id);
      setIsFav(false);
    } else {
      addToFavorites(movie.id);
      setIsFav(true);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-card-poster">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          loading="lazy"
        />
        <button
          className={`favorite-btn ${isFav ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFav ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        {movie.vote_average > 0 && (
          <div className="movie-rating">
            <span>★</span>
            {movie.vote_average.toFixed(1)}
          </div>
        )}
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className="movie-card-year">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;

