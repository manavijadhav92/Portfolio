import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/movies")
      .then(res => setMovies(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Movie Watchlist</h1>
      {movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <ul>
          {movies.map(movie => (
            <li key={movie._id}>
              <strong>{movie.title}</strong> ({movie.year}) — {movie.genre} — {movie.watched ? "Watched" : "To Watch"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
