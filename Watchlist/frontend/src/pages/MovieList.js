import React, { useEffect, useState } from "react";
import axios from "axios";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await axios.get("http://localhost:5000/api/movies");
        setMovies(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch movies");
        setLoading(false);
      }
    }
    fetchMovies();
  }, []);

  const containerStyle = {
    maxWidth: "900px",
    margin: "2rem auto",
    padding: "1rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.5rem",
  };

  const cardStyle = {
    padding: "1rem",
    borderRadius: "12px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
    backgroundColor: "#fff",
    transition: "transform 0.2s ease",
  };

  const cardHover = {
    transform: "scale(1.03)",
    boxShadow: "0 6px 16px rgba(0,0,0,0.16)",
  };

  const titleStyle = {
    margin: "0 0 0.5rem",
    fontSize: "1.3rem",
    color: "#222",
  };

  const detailStyle = {
    margin: "0.2rem 0",
    color: "#555",
    fontSize: "0.95rem",
  };

  const watchedBadge = {
    display: "inline-block",
    padding: "0.25rem 0.7rem",
    borderRadius: "12px",
    fontSize: "0.75rem",
    fontWeight: "700",
    backgroundColor: "#28a745",
    color: "white",
    marginTop: "0.6rem",
  };

  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (loading) return <p style={{ textAlign: "center" }}>Loading movies...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem", color: "#333" }}>
        Movie Watchlist
      </h1>
      {movies.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>
          No movies found. Add some movies!
        </p>
      ) : (
        <div style={gridStyle}>
          {movies.map((movie, index) => (
            <div
              key={movie._id}
              style={{
                ...cardStyle,
                ...(hoveredIndex === index ? cardHover : {}),
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <h2 style={titleStyle}>{movie.title}</h2>
              <p style={detailStyle}>
                <strong>Genre:</strong> {movie.genre || "N/A"}
              </p>
              <p style={detailStyle}>
                <strong>Year:</strong> {movie.year || "Unknown"}
              </p>
              {movie.watched && <span style={watchedBadge}>Watched</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieList;
