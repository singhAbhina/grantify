import { useState, useEffect } from 'react';
import { fetchPopularMovies, searchMovies, discoverMovies } from '../api/tmdb';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    genre: null,
    year: null,
    rating: null,
  });

  useEffect(() => {
    loadMovies();
  }, [currentPage, searchQuery, filters]);

  const loadMovies = async () => {
    try {
      setLoading(true);
      setError(null);

      let data;
      if (searchQuery) {
        data = await searchMovies(searchQuery, currentPage);
      } else if (filters.genre || filters.year || filters.rating) {
        data = await discoverMovies(filters, currentPage);
      } else {
        data = await fetchPopularMovies(currentPage);
      }

      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    } catch (err) {
      setError('Failed to load movies. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    setSearchQuery('');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      <div className="home-container">
        <h1 className="page-title">Discover Movies</h1>
        <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
        <FilterBar onFilterChange={handleFilterChange} filters={filters} />

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={loadMovies} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        <MovieGrid movies={movies} loading={loading} />

        {!loading && !error && movies.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default Home;

