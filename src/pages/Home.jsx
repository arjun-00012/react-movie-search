import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';

export default function Home({ favorites, toggleFavorite, setDetailId }) {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); 
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery.length < 3) {
      setMovies([]);
      setError(null);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://www.omdbapi.com/?s=${debouncedQuery}&apikey=eb848d54`);
        
        if (res.status === 401) {
          setError("API Key not activated. Please check your email and click the activation link.");
          setMovies([]);
          return;
        }  

        const data = await res.json();

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setError(data.Error);
          setMovies([]);
        }
      } catch (err) {
        setError("Failed to connect to the movie database. Please check your internet.");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedQuery]);

  return (
    <div style={{ padding: '20px' }}>
      <input 
        type="text" 
        placeholder="Search for a movie (min 3 chars)..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        style={{ 
          width: '100%', 
          padding: '12px', 
          marginBottom: '20px', 
          borderRadius: '8px', 
          border: '1px solid #ccc',
          backgroundColor: '#1a1a1a',
          color: '#fff'
        }}
      />
      
      {loading && <p style={{ textAlign: 'center', color: '#fff' }}>Searching movies...</p>}
      
      {error && (
        <div style={{ 
          padding: '15px', 
          backgroundColor: '#ffebee', 
          color: '#c62828', 
          borderRadius: '8px', 
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <strong>Notice:</strong> {error}
        </div>
      )}
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
        gap: '20px' 
      }}>
        {movies.map(movie => (
          <MovieCard 
            key={movie.imdbID} 
            movie={movie} 
            onSelect={() => setDetailId(movie.imdbID)}
            isFavorite={favorites.some(f => f.imdbID === movie.imdbID)}
            onToggleFav={toggleFavorite}
          />
        ))}
      </div>

      {!loading && !error && movies.length === 0 && query.length >= 3 && (
        <p style={{ textAlign: 'center', color: '#666' }}>No results found for "{query}"</p>
      )}
    </div>
  );
}