import React from "react";
import { Link } from "react-router-dom";
import movies from "./moviesData";

function Movies() {
  return (
    <div className="movies-container">
      {movies.map((movie) => (
        <div className="movie-card" key={movie.id}>
          <img src={movie.image} alt={movie.title} />
          <h3>{movie.title}</h3>

          <Link to={`/movie/${movie.id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Movies;