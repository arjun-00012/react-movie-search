import { useState, useEffect } from 'react';

const API_KEY = 'eb848d54';

export default function MovieModal({ isOpen, onClose, imdbID }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!imdbID || !isOpen) return;

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${API_KEY}`);
        const data = await res.json();

        if (data.Response === "True") {
          setDetails(data);
        } else {
          console.error("OMDb Error:", data.Error);
        }
      } catch (err) {
        console.error("Error fetching details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [imdbID, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={modalOverlayStyle} onClick={onClose}>
      <div className="modal-content" style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={closeBtnStyle}>✕</button>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px', color: '#fff' }}>Loading...</div>
        ) : details ? (
          <div style={modalBody}>
            <div style={posterSection}>
              <img
                src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                alt={details.Title}
                style={modalImage}
              />
            </div>

            <div style={detailsSection}>
              <h1 style={modalTitle}>{details.Title}</h1>
              <div style={metaData}>
                <span style={badge}>{details.Year}</span>
                <span style={badge}>{details.Runtime}</span>
                <span style={ratingBadge}>⭐ {details.imdbRating}</span>
              </div>

              <p style={genreText}><strong>Genre:</strong> {details.Genre}</p>
              <p style={directorText}><strong>Director:</strong> {details.Director}</p>

              <div style={plotContainer}>
                <h3 style={{ marginBottom: '8px', color: '#00d1b2' }}>Overview</h3>
                <p style={plotText}>{details.Plot}</p>
              </div>
            </div>
          </div>
        ) : (
          <p style={{ color: '#fff', padding: '20px' }}>Error loading details.</p>
        )}
      </div>
    </div>
  );
}

const modalOverlayStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
  display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000
};

const modalContentStyle = {
  background: '#1a1a1a', color: '#fff', padding: '0', borderRadius: '16px',
  maxWidth: '850px', width: '95%', position: 'relative', overflow: 'hidden',
  boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '1px solid #333'
};

const closeBtnStyle = {
  position: 'absolute', top: '15px', right: '15px', zIndex: 10,
  background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff',
  width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer'
};

const modalBody = { display: 'flex', flexDirection: 'row', flexWrap: 'wrap' };
const posterSection = { flex: '1 1 300px', maxWidth: '350px' };
const modalImage = { width: '100%', height: '100%', objectFit: 'cover' };
const detailsSection = { flex: '2 1 400px', padding: '40px' };
const modalTitle = { fontSize: '2.2rem', margin: '0 0 10px 0', fontWeight: '800' };
const metaData = { display: 'flex', gap: '10px', marginBottom: '20px' };
const badge = { background: '#333', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem' };
const ratingBadge = { background: '#f5c518', color: '#000', padding: '4px 10px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.8rem' };
const plotContainer = { marginTop: '25px', borderTop: '1px solid #333', paddingTop: '20px' };
const plotText = { lineHeight: '1.6', color: '#ccc', fontSize: '1rem' };
const genreText = { margin: '5px 0', color: '#aaa' };
const directorText = { margin: '5px 0', color: '#aaa' };