import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/movies";

function App() {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("all"); // all, watched, to-watch
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    year: "",
    watched: false,
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch movies on load
  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await axios.get(API_URL);
      setMovies(res.data);
    } catch (error) {
      console.error("Failed to fetch movies", error);
    }
  };

  // Handle form input changes
  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add or Update movie submit
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing movie
        await axios.put(`${API_URL}/${editingId}`, {
          ...formData,
          year: Number(formData.year),
        });
        setEditingId(null);
      } else {
        // Add new movie
        await axios.post(API_URL, {
          ...formData,
          year: Number(formData.year),
        });
      }
      setFormData({ title: "", genre: "", year: "", watched: false });
      fetchMovies();
    } catch (error) {
      console.error("Error saving movie:", error);
    }
  };

  // Delete movie
  const handleDelete = async id => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchMovies();
    } catch (error) {
      console.error("Failed to delete movie", error);
    }
  };

  // Edit movie: prefill form
  const handleEdit = movie => {
    setFormData({
      title: movie.title,
      genre: movie.genre,
      year: movie.year,
      watched: movie.watched,
    });
    setEditingId(movie._id);
  };

  // Toggle watched status directly
  const toggleWatched = async movie => {
    try {
      await axios.put(`${API_URL}/${movie._id}`, {
        ...movie,
        watched: !movie.watched,
      });
      fetchMovies();
    } catch (error) {
      console.error("Failed to toggle watched", error);
    }
  };

  // Filter movies
  const filteredMovies = movies.filter(movie => {
    if (filter === "all") return true;
    if (filter === "watched") return movie.watched;
    if (filter === "to-watch") return !movie.watched;
    return true;
  });

  return (
    <div style={{ maxWidth: 700, margin: "auto", padding: "1rem" }}>
      <h1>Movie Watchlist</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ marginRight: 10 }}
        />
        <input
          name="genre"
          placeholder="Genre"
          value={formData.genre}
          onChange={handleChange}
          style={{ marginRight: 10 }}
        />
        <input
          name="year"
          type="number"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
          style={{ marginRight: 10, width: 80 }}
        />
        <label style={{ marginRight: 10 }}>
          <input
            name="watched"
            type="checkbox"
            checked={formData.watched}
            onChange={handleChange}
          />{" "}
          Watched
        </label>
        <button type="submit">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormData({ title: "", genre: "", year: "", watched: false });
            }}
            style={{ marginLeft: 10 }}
          >
            Cancel
          </button>
        )}
      </form>

      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={() => setFilter("all")}
          disabled={filter === "all"}
          style={{ marginRight: 10 }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("watched")}
          disabled={filter === "watched"}
          style={{ marginRight: 10 }}
        >
          Watched
        </button>
        <button
          onClick={() => setFilter("to-watch")}
          disabled={filter === "to-watch"}
        >
          To Watch
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredMovies.length === 0 && <li>No movies found.</li>}
        {filteredMovies.map(movie => (
          <li
            key={movie._id}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              marginBottom: 10,
              borderRadius: 5,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{movie.title}</strong> ({movie.year}) - {movie.genre}{" "}
              [{movie.watched ? "Watched" : "To Watch"}]
            </div>
            <div>
              <button
                onClick={() => toggleWatched(movie)}
                style={{ marginRight: 5 }}
              >
                Toggle Watched
              </button>
              <button onClick={() => handleEdit(movie)} style={{ marginRight: 5 }}>
                Edit
              </button>
              <button onClick={() => handleDelete(movie._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
