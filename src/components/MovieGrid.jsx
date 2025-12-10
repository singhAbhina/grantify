import MovieCard from './MovieCard';
import './MovieGrid.css';

const MovieGrid = ({ movies, loading }) => {
  if (loading) {
    return (
      <div className="movie-grid">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="movie-card skeleton">
            <div className="movie-card-poster skeleton-poster"></div>
            <div className="movie-card-info">
              <div className="skeleton-title"></div>
              <div className="skeleton-year"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="no-results">
        <p>No movies found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;

