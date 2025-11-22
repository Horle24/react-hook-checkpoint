import React, { useState } from 'react';

const AddMovie = ({ onAddMovie }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddMovie({ title, description, posterURL, rating: parseFloat(rating) });
    setTitle('');
    setDescription('');
    setPosterURL('');
    setRating('');
  };
 

  const resetForm = () => {
    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: ''
    });
    setIsFormOpen(false);
  };

  return (
    
    <div className="add-movie">
      <button 
        className={`toggle-form-btn ${isFormOpen ? 'cancel' : 'add'}`}
        onClick={() => setIsFormOpen(!isFormOpen)}
      >
        {isFormOpen ? '✕ Cancel' : '➕ Add New Movie'}
      </button>

      {isFormOpen && (
        <form className="movie-form" onSubmit={handleSubmit}>
          <h3>Add New Movie</h3>
          
          <div className="form-group">
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={newMovie.title}
              onChange={handleChange}
              placeholder="Enter movie title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description:</label>
            <textarea
              name="description"
              value={newMovie.description}
              onChange={handleChange}
              placeholder="Enter movie description"
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Poster URL:</label>
            <input
              type="url"
              name="posterURL"
              value={newMovie.posterURL}
              onChange={handleChange}
              placeholder="https://example.com/poster.jpg"
              required
            />
          </div>

          <div className="form-group">
            <label>Rating (1-10):</label>
            <input
              type="number"
              name="rating"
              value={newMovie.rating}
              onChange={handleChange}
              min="1"
              max="10"
              step="0.1"
              placeholder="8.5"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Add Movie
            </button>
            <button type="button" className="cancel-btn" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddMovie;