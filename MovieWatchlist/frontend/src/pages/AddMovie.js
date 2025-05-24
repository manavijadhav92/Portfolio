import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddMovie() {
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    year: "",
    watched: false,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/movies", {
        ...formData,
        year: Number(formData.year),
      });
      navigate("/"); // Redirect to Home after adding
    } catch (error) {
      console.error("Error adding movie:", error);
    }
  };

  const containerStyle = {
    maxWidth: "400px",
    margin: "2rem auto",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "600",
    color: "#333",
  };

  const inputStyle = {
    width: "100%",
    padding: "8px 12px",
    marginBottom: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    boxSizing: "border-box",
  };

  const checkboxContainer = {
    display: "flex",
    alignItems: "center",
    marginBottom: "1.5rem",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    fontWeight: "700",
    fontSize: "1.1rem",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  const buttonHoverStyle = {
    backgroundColor: "#0056b3",
  };

  // For hover effect with inline styles, we can use state:
  const [isHover, setIsHover] = React.useState(false);

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#222" }}>
        Add a New Movie
      </h1>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle} htmlFor="title">
          Title <span style={{ color: "red" }}>*</span>
        </label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Enter movie title"
          style={inputStyle}
        />

        <label style={labelStyle} htmlFor="genre">
          Genre
        </label>
        <input
          id="genre"
          type="text"
          name="genre"
          value={formData.genre}
          onChange={handleChange}
          placeholder="Enter genre"
          style={inputStyle}
        />

        <label style={labelStyle} htmlFor="year">
          Year
        </label>
        <input
          id="year"
          type="number"
          name="year"
          value={formData.year}
          onChange={handleChange}
          placeholder="Enter release year"
          style={inputStyle}
        />

        <div style={checkboxContainer}>
          <input
            id="watched"
            type="checkbox"
            name="watched"
            checked={formData.watched}
            onChange={handleChange}
            style={{ marginRight: "8px" }}
          />
          <label htmlFor="watched" style={{ fontWeight: "600", color: "#333" }}>
            Watched
          </label>
        </div>

        <button
          type="submit"
          style={isHover ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          Add Movie
        </button>
      </form>
    </div>
  );
}

export default AddMovie;
