// components/MovieList.js
import React from 'react';
import MovieCard from './moviecard';

const MovieList = ({ movies }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <h3>No movies found 😞</h3>
        <p>Try adjusting your filters or add a new movie!</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <div className="movies-count">
        Showing {movies.length} movie{movies.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
};

export default MovieList;