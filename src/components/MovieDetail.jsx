import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails } from '../api/tmdb';
import { getImageUrl } from '../api/tmdb';
import { isFavorite, addToFavorites, removeFromFavorites } from '../utils/localStorage';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(id);
        setMovie(data);
        setIsFav(isFavorite(data.id));
      } catch (err) {
        setError('Failed to load movie details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadMovie();
    }
  }, [id]);

  const handleFavoriteToggle = () => {
    if (isFav) {
      removeFromFavorites(movie.id);
      setIsFav(false);
    } else {
      addToFavorites(movie.id);
      setIsFav(true);
    }
  };

  if (loading) {
    return (
      <div className="movie-detail-container">
        <div className="movie-detail-skeleton">
          <div className="skeleton-poster-large"></div>
          <div className="skeleton-info">
            <div className="skeleton-title-large"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="movie-detail-container">
        <div className="error-message">
          <p>{error || 'Movie not found'}</p>
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const trailer = movie.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  return (
    <div className="movie-detail-container">
      <Link to="/" className="back-link">
        ← Back to Movies
      </Link>

      <div className="movie-detail">
        <div className="movie-detail-poster">
          <img
            src={getImageUrl(movie.poster_path, 'w500')}
            alt={movie.title}
          />
        </div>

        <div className="movie-detail-info">
          <div className="movie-detail-header">
            <h1>{movie.title}</h1>
            <button
              className={`favorite-btn-large ${isFav ? 'active' : ''}`}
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
          </div>

          <div className="movie-detail-meta">
            {movie.release_date && (
              <span>{new Date(movie.release_date).getFullYear()}</span>
            )}
            {movie.runtime > 0 && <span>{movie.runtime} min</span>}
            {movie.vote_average > 0 && (
              <span className="rating">
                ★ {movie.vote_average.toFixed(1)}
              </span>
            )}
          </div>

          {movie.genres && movie.genres.length > 0 && (
            <div className="movie-genres">
              {movie.genres.map((genre) => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          {movie.overview && (
            <div className="movie-overview">
              <h2>Overview</h2>
              <p>{movie.overview}</p>
            </div>
          )}

          {movie.credits?.cast && movie.credits.cast.length > 0 && (
            <div className="movie-cast">
              <h2>Cast</h2>
              <div className="cast-list">
                {movie.credits.cast.slice(0, 10).map((actor) => (
                  <div key={actor.id} className="cast-member">
                    <img
                      src={getImageUrl(actor.profile_path, 'w185')}
                      alt={actor.name}
                    />
                    <p>{actor.name}</p>
                    <span>{actor.character}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {trailer && (
            <div className="movie-trailer">
              <h2>Trailer</h2>
              <div className="trailer-container">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title="Movie Trailer"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;

