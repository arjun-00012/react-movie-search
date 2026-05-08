import MovieCard from '../components/MovieCard';

export default function Favorites({ favorites, toggleFavorite, setDetailId }) {
  return (
    <div style={{ padding: '20px' }}>
      <h1>My Favorite Movies</h1>
      <hr />
      
      {favorites.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <p>You haven't added any favorites yet!</p>
          <a href="/">Go search for some movies.</a>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
          gap: '20px',
          marginTop: '20px'
        }}>
          {favorites.map(movie => (
            <MovieCard 
              key={movie.imdbID} 
              movie={movie} 
              isFavorite={true} 
              onToggleFav={toggleFavorite}
              onSelect={setDetailId}
            />
          ))}
        </div>
      )}
    </div>
  );
}