import { useState, useEffect } from 'react';
import { getGenres } from '../api/tmdb';
import './FilterBar.css';

const FilterBar = ({ onFilterChange, filters }) => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const data = await getGenres();
        setGenres(data);
      } catch (error) {
        console.error('Failed to load genres:', error);
      } finally {
        setLoading(false);
      }
    };
    loadGenres();
  }, []);

  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value || null });
  };

  return (
    <div className="filter-bar">
      <select
        className="filter-select"
        value={filters.genre || ''}
        onChange={(e) => handleChange('genre', e.target.value)}
        disabled={loading}
      >
        <option value="">All Genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      <select
        className="filter-select"
        value={filters.year || ''}
        onChange={(e) => handleChange('year', e.target.value)}
      >
        <option value="">All Years</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

      <select
        className="filter-select"
        value={filters.rating || ''}
        onChange={(e) => handleChange('rating', e.target.value)}
      >
        <option value="">All Ratings</option>
        <option value="7">7+ Rating</option>
        <option value="8">8+ Rating</option>
        <option value="9">9+ Rating</option>
      </select>

      {(filters.genre || filters.year || filters.rating) && (
        <button
          className="filter-clear"
          onClick={() => onFilterChange({ genre: null, year: null, rating: null })}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default FilterBar;

