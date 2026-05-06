import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import './App.css';

// Your activated API key is already added here:
const API_URL = 'https://www.omdbapi.com/?apikey=972a3349';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('Batman');
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovies = async (title, pageNum = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}&s=${title}&page=${pageNum}`);
      const data = await response.json();

      if (data.Response === "True") {
        if (pageNum === 1) {
          setMovies(data.Search);
        } else {
          setMovies((prev) => [...prev, ...data.Search]);
        }
      } else {
        if (pageNum === 1) {
          setError(data.Error);
          setMovies([]);
        }
      }
    } catch (err) {
      setError("Failed to fetch movies. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieDetails = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}&i=${id}&plot=full`);
      const data = await response.json();
      setSelectedMovie(data);
    } catch (err) {
      console.error("Error fetching movie details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchMovies(searchTerm, 1);
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1); 
    searchMovies(term, 1);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    searchMovies(searchTerm, nextPage);
  };

  return (
    <div className="app">
      <h1>MovieLand</h1>

      <SearchBar onSearch={handleSearch} />

      {error && <div className="error-message">{error}</div>}

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div className="movie-detail-overlay" onClick={() => setSelectedMovie(null)}>
          <div className="movie-detail-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedMovie(null)}>X</button>
            <img 
              src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'} 
              alt={selectedMovie.Title} 
            />
            <div className="details">
              <h2>{selectedMovie.Title} ({selectedMovie.Year})</h2>
              <p><strong>Genre:</strong> {selectedMovie.Genre}</p>
              <p><strong>IMDB Rating:</strong> ⭐ {selectedMovie.imdbRating}</p>
              <p className="plot">{selectedMovie.Plot}</p>
              <p><strong>Actors:</strong> {selectedMovie.Actors}</p>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        {movies.map((movie, index) => (
          <MovieCard 
            key={`${movie.imdbID}-${index}`} 
            movie={movie} 
            onClick={fetchMovieDetails} 
          />
        ))}
      </div>

      {loading && <div className="spinner">Loading...</div>}

      {movies.length > 0 && !loading && (
        <button className="load-more-btn" onClick={handleLoadMore}>
          Load More
        </button>
      )}
    </div>
  );
}

export default App;