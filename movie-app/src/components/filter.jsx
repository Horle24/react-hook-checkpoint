
import React from 'react';

const Filter = ({ filter, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filter,
      [name]: value
    });
  };

  const clearFilters = () => {
    onFilterChange({ title: '', rating: '' });
  };

  return (
    <div className="filter">
      <h2>🔍 Filter Movies</h2>
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="title">Search by Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter movie title..."
            value={filter.title}
            onChange={handleChange}
          />
        </div>
        
        <div className="filter-group">
          <label htmlFor="rating">Minimum Rating:</label>
          <select
            id="rating"
            name="rating"
            value={filter.rating}
            onChange={handleChange}
          >
            <option value="">All Ratings</option>
            <option value="9">9+ Stars</option>
            <option value="8">8+ Stars</option>
            <option value="7">7+ Stars</option>
            <option value="6">6+ Stars</option>
            <option value="5">5+ Stars</option>
          </select>
        </div>
        
        <button 
          className="clear-filters" 
          onClick={clearFilters}
          disabled={!filter.title && !filter.rating}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default Filter;