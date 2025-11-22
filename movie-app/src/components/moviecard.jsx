
import React from 'react';

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={movie.posterURL} alt={movie.title} />
        <div className="movie-rating">
          ⭐ {movie.rating}/10
        </div>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-description">{movie.description}</p>
        <div className="movie-meta">
          <span className="rating-badge">Rating: {movie.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;