// App.js
import React, { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import './App.css';

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'Inception',
      description: 'A thief who steals corporate secrets through dream-sharing technology.',
      posterURL: 'https://via.placeholder.com/300x450/0000FF/FFFFFF?text=Inception',
      rating: 8.8
    },
    {
      id: 2,
      title: 'The Shawshank Redemption',
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      posterURL: 'https://via.placeholder.com/300x450/FF0000/FFFFFF?text=Shawshank',
      rating: 9.3
    },
    {
      id: 3,
      title: 'The Dark Knight',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.',
      posterURL: 'https://via.placeholder.com/300x450/000000/FFFFFF?text=Dark+Knight',
      rating: 9.0
    }
  ]);

  const [filter, setFilter] = useState({
    title: '',
    rating: ''
  });

 
  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

 
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(filter.title.toLowerCase());
    const matchesRating = filter.rating === '' || movie.rating >= parseFloat(filter.rating);
    return matchesTitle && matchesRating;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 My Movie Collection</h1>
        <p>Your personal movie database</p>
      </header>
      
      <div className="container">
        <div className="sidebar">
          <AddMovie onAddMovie={addMovie} />
        </div>
        
        <div className="main-content">
          <Filter filter={filter} onFilterChange={setFilter} />
          <MovieList movies={filteredMovies} />
        </div>
      </div>
    </div>
  );
};

export default App;