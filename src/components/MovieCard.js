import React from 'react';

const MovieCard = ({ movie, onClick }) => {
  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/400x600?text=No+Poster+Available';
  };

  return (
    <div className="movie-card" onClick={() => onClick(movie.imdbID)}>
      <div className="year-tag">
        <p>{movie.Year}</p>
      </div>
      <div className="poster">
        <img 
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'} 
          alt={movie.Title} 
          onError={handleImageError}
        />
      </div>
      <div className="info">
        <span>{movie.Type}</span>
        <h3>{movie.Title}</h3>
      </div>
    </div>
  );
};

export default MovieCard;