import debounce from "lodash/debounce";
import React, { useCallback, useEffect, useState } from "react";
import { fetchGenres, fetchMoviesByGenre } from "../services/api";
import Loader from "./Loader";
import MovieList from "./MovieList";

function SearchByGenre() {
  // États pour gérer les genres, les films et les filtres
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    genre: "",
    sort_by: "-imdb_score",
    page_size: 5,
    page: 1,
  });

  // État pour gérer la pagination
  const [totalPages, setTotalPages] = useState(1);

  // Chargement initial des genres
  useEffect(() => {
    const loadGenres = async () => {
      try {
        const results = await fetchGenres();
        setGenres(results.results);
      } catch (error) {
        setError(
          "Impossible de charger les genres. Veuillez réessayer plus tard."
        );
      }
    };
    loadGenres();
  }, []);

  // Fonction de recherche avec debounce pour limiter les appels API
  const debouncedSearch = useCallback(
    debounce(async (currentFilters) => {
      if (currentFilters.genre) {
        setLoading(true);
        setError(null);
        try {
          const results = await fetchMoviesByGenre(
            currentFilters.genre,
            currentFilters.sort_by,
            currentFilters.page_size,
            currentFilters.page
          );
          setMovies(results.results);
          setTotalPages(Math.ceil(results.count / currentFilters.page_size));
        } catch (error) {
          setError(
            "Impossible de récupérer les films. Veuillez réessayer plus tard."
          );
        } finally {
          setLoading(false);
        }
      }
    }, 300),
    []
  );

  // Gestion du changement dans les filtres
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = {
      ...filters,
      [name]: name === "page_size" ? Number(value) : value,
      page: 1, // Réinitialise la page à 1 lors d'un changement de filtre
    };
    setFilters(newFilters);
    debouncedSearch(newFilters);
  };

  // Gestion du changement de page
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      const newFilters = { ...filters, page: newPage };
      setFilters(newFilters);
      debouncedSearch(newFilters);
    }
  };

  return (
    <div className="search-by-genre">
      <h2>Recherche par Genre</h2>
      <div className="filters">
        <select
          name="genre"
          onChange={handleFilterChange}
          value={filters.genre}
          aria-label="Sélectionner un genre"
        >
          <option value="">Sélectionner un Genre</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.name}>
              {genre.name}
            </option>
          ))}
        </select>
        <select
          name="sort_by"
          onChange={handleFilterChange}
          value={filters.sort_by}
          aria-label="Trier les résultats"
        >
          <option value="-imdb_score">Les mieux notés</option>
          <option value="imdb_score">Les moins bien notés</option>
        </select>
        <select
          name="page_size"
          onChange={handleFilterChange}
          value={filters.page_size}
          aria-label="Nombre de résultats par page"
        >
          <option value="5">5 résultats</option>
          <option value="10">10 résultats</option>
          <option value="20">20 résultats</option>
          <option value="50">50 résultats</option>
        </select>
      </div>

      {error && (
        <p className="text-red-500 mb-4" role="alert">
          {error}
        </p>
      )}

      {!error && loading ? (
        <Loader />
      ) : (
        <>
          <MovieList movies={movies} />
          {totalPages > 1 && (
            <nav
              className="pagination"
              aria-label="Navigation des pages de résultats"
            >
              <button
                onClick={() => handlePageChange(filters.page - 1)}
                disabled={filters.page === 1}
                className={`w-20 ${
                  filters.page === 1 ? "opacity-50 cursor-not-allowed" : ""
                }`}
                aria-label="Page précédente"
              >
                Précédent
              </button>
              <span>
                Page {filters.page} sur {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(filters.page + 1)}
                disabled={filters.page === totalPages}
                className={`w-20 ${
                  filters.page === totalPages
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
                aria-label="Page suivante"
              >
                Suivant
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default SearchByGenre;
