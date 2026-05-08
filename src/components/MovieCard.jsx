export default function MovieCard({ movie, onSelect, isFavorite, onToggleFav }) {
  return (
    <div className="movie-card" style={cardStyle}>
      <div style={imageContainer}>
        <img 
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
          alt={movie.Title} 
          style={imageStyle}
        />
        <div style={overlayStyle}>
          <button onClick={() => onToggleFav(movie)} style={favBtnStyle}>
            {isFavorite ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
      
      <div style={infoStyle}>
        <h3 style={titleStyle}>{movie.Title}</h3>
        <div style={footerStyle}>
          <span style={yearStyle}>{movie.Year}</span>
          <button onClick={() => onSelect(movie.imdbID)} style={detailsBtnStyle}>
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: '#1e1e1e',
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  cursor: 'pointer',
  boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
  display: 'flex',
  flexDirection: 'column'
};

const imageContainer = { position: 'relative', overflow: 'hidden' };

const imageStyle = {
  width: '100%',
  aspectRatio: '2/3',
  objectFit: 'cover',
  display: 'block'
};

const overlayStyle = {
  position: 'absolute',
  top: '10px',
  right: '10px',
  zIndex: 2
};

const favBtnStyle = {
  background: 'rgba(0,0,0,0.5)',
  backdropFilter: 'blur(5px)',
  border: 'none',
  borderRadius: '50%',
  width: '35px',
  height: '35px',
  cursor: 'pointer',
  fontSize: '18px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const infoStyle = { padding: '15px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };

const titleStyle = {
  fontSize: '1rem',
  margin: '0 0 10px 0',
  color: '#fff',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis'
};

const footerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center' };

const yearStyle = { color: '#aaa', fontSize: '0.9rem' };

const detailsBtnStyle = {
  background: '#00d1b2',
  color: '#fff',
  border: 'none',
  padding: '6px 12px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '0.8rem'
};