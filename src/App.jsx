import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import MovieModal from './components/MovieModal';

export default function App() {
  const [favorites, setFavorites] = useLocalStorage('my-movies', []);
  
  const [selectedId, setSelectedId] = useState(null);

  const toggleFavorite = (movie) => {
    setFavorites(prev => {
      const exists = prev.find(m => m.imdbID === movie.imdbID);
      if (exists) return prev.filter(m => m.imdbID !== movie.imdbID);
      return [...prev, movie];
    });
  };

  return (
    <BrowserRouter>
      <nav style={navStyle}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>🎬 MovieSearch</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/" style={linkStyle}>Search</Link>
          <Link to="/favorites" style={linkStyle}>
            My Favorites ({favorites.length})
          </Link>
        </div>
      </nav>
      
      <Routes>
        <Route 
          path="/" 
          element={
            <Home 
              favorites={favorites} 
              toggleFavorite={toggleFavorite} 
              setDetailId={setSelectedId} 
            />
          } 
        />
        <Route 
          path="/favorites" 
          element={
            <Favorites 
              favorites={favorites} 
              toggleFavorite={toggleFavorite} 
              setDetailId={setSelectedId} 
            />
          } 
        />
      </Routes>

      <MovieModal 
        isOpen={!!selectedId} 
        imdbID={selectedId} 
        onClose={() => setSelectedId(null)} 
      />
    </BrowserRouter>
  );
}

const navStyle = {
  padding: '1rem 2rem',
  background: '#1a1a1a',
  color: 'white',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px'
};

const linkStyle = {
  color: '#00d1b2',
  textDecoration: 'none',
  fontWeight: '500'
};