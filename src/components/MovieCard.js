import PropTypes from "prop-types";
import React, { useState } from "react";
import MovieModal from "./MovieModal";

function MovieCard({ movie }) {
  /* État pour gérer l'ouverture et la fermeture de la modal */
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* Fonction pour ouvrir la modal */
  const handleCardClick = () => {
    setIsModalOpen(true);
  };

  /* Fonction pour fermer la modal */
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <button
        onClick={handleCardClick}
        aria-label={`Voir les détails de ${movie.title}`}
        className="group bg-white flex flex-col shadow-md overflow-hidden transform duration-500 hover:scale-105 cursor-pointer"
      >
        <img
          src={movie.image_url}
          alt={`${movie.title} poster`}
          onError={
            (e) => (e.target.src = "/CardIMGPlaceholder.png") // Image de remplacement en cas d'erreur
          }
          className="w-full h-auto object-cover"
        />
        <div className="px-2 pt-2">
          <h3 className="group-hover:text-gray-200">
            {movie.title} ({movie.year})
          </h3>
          <p className="text-sm text-gray-700 group-hover:text-gray-200">
            🏆 Score IMDB : {movie.imdb_score}
          </p>
        </div>
      </button>
      {isModalOpen && <MovieModal movie={movie} onClose={handleCloseModal} />}
    </>
  );
}

// Types des propriétés
MovieCard.propTypes = {
  movie: PropTypes.shape({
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
  }).isRequired,
};

export default MovieCard;
