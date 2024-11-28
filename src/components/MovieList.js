import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  // État pour gérer les films visibles
  const [visibleMovies, setVisibleMovies] = useState([]);

  // Effet pour afficher les films un par un
  useEffect(() => {
    let timers = [];
    if (movies.length > 0) {
      setVisibleMovies([]);
      movies.forEach((movie, index) => {
        const timer = setTimeout(() => addMovie(movie), index * 400);
        timers.push(timer);
      });

      const addMovie = (movie) => {
        setVisibleMovies((prevVisibleMovies) => [...prevVisibleMovies, movie]);
      };
    }
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [movies]);

  // Si aucun film n'est fourni, ne rien afficher
  if (!movies || movies.length === 0) return null;

  return (
    <div className="movie-list grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-3">
      {visibleMovies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

MovieList.propTypes = {
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      year: PropTypes.number.isRequired,
      image_url: PropTypes.string,
      imdb_score: PropTypes.string.isRequired,
      votes: PropTypes.number.isRequired,
      directors: PropTypes.arrayOf(PropTypes.string).isRequired,
      actors: PropTypes.arrayOf(PropTypes.string).isRequired,
      writers: PropTypes.arrayOf(PropTypes.string).isRequired,
      genres: PropTypes.arrayOf(PropTypes.string).isRequired,
      imdb_url: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default MovieList;
