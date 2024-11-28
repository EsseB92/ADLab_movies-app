import PropTypes from "prop-types";
import React from "react";

function MovieModal({ movie, onClose }) {
  // Si aucune donnée de film n'est fournie, ne rien afficher
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/85 flex justify-center items-center z-50">
      <div className="relative bg-white rounded-lg shadow-lg overflow-hidden h-[95vh] transition-transform transform duration-300 ease-out mx-5">
        <img
          src={movie.image_url}
          alt={`${movie.title} poster`}
          className="w-full h-full object-cover"
        />

        <button
          onClick={onClose}
          className="absolute top-1 right-1 bg-transparent text-red-600 text-3xl w-8 h-8 font-bold flex items-center border-none justify-center rounded-full z-30 hover:bg-transparent hover:text-red-700"
          aria-label="Fermer la modal"
        >
          &times; {/* Symbole de x */}
        </button>

        <div className="absolute top-0 bottom-0 left-0 right-0 text-white bg-gradient-to-t from-black/100 to-black/0">
          <div className="absolute flex flex-col bottom-0 gap-2 p-4">
            <h2 className="text-center text-white">
              {movie.title} ({movie.year})
            </h2>
            <div className="flex justify-between items-center gap-2">
              <p>
                <strong>Note IMDB :</strong> {movie.imdb_score}
              </p>
              <p>
                <strong>Nombre de votes :</strong> {movie.votes}
              </p>
            </div>
            <p>
              <strong>Réalisateurs :</strong> {movie.directors.join(", ")}
            </p>
            <p>
              <strong>Acteurs :</strong> {movie.actors.join(", ")}
            </p>
            <p>
              <strong>Scénariste :</strong> {movie.writers.join(", ")}
            </p>
            <p>
              <strong>Genres :</strong> {movie.genres.join(", ")}
            </p>
            <a
              href={movie.imdb_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 fit-content"
              aria-label={`Voir ${movie.title} sur IMDB`}
            >
              Voir sur IMDB
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Types de propriétés
MovieModal.propTypes = {
  movie: PropTypes.shape({
    title: PropTypes.string.isRequired,
    year: PropTypes.string.isRequired,
    image_url: PropTypes.string,
    imdb_score: PropTypes.string.isRequired,
    votes: PropTypes.string.isRequired,
    directors: PropTypes.arrayOf(PropTypes.string).isRequired,
    actors: PropTypes.arrayOf(PropTypes.string).isRequired,
    writers: PropTypes.arrayOf(PropTypes.string).isRequired,
    genres: PropTypes.arrayOf(PropTypes.string).isRequired,
    imdb_url: PropTypes.string.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired, // Fonction pour fermer la modal
};

export default MovieModal;
