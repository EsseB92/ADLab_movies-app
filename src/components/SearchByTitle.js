import debounce from "lodash/debounce";
import React, { useCallback, useState } from "react";
import { fetchMoviesByTitle } from "../services/api";
import Loader from "./Loader";
import MovieList from "./MovieList";

const currentYear = new Date().getFullYear();

function SearchByTitle() {
  // États pour gérer la recherche, les filtres et la pagination
  const [title, setTitle] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);
  const [filters, setFilters] = useState({
    min_year: "",
    max_year: "",
    imdb_score_min: "",
    imdb_score_max: "",
    director_contains: "",
    actor_contains: "",
    genre_contains: "",
    sort_by: "-imdb_score",
    page: 1,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fonction de recherche avec debounce pour limiter les appels API
  const debouncedSearch = useCallback(
    debounce(async (searchTerm, searchFilters) => {
      if (searchTerm) {
        setLoading(true);
        setError(null);
        try {
          const queryParams = new URLSearchParams({
            title_contains: searchTerm,
            ...Object.fromEntries(
              Object.entries(searchFilters).filter(([_, v]) => v !== "")
            ),
          });
          const results = await fetchMoviesByTitle(queryParams.toString());
          setMovies(results.results);
          setTotalPages(Math.ceil(results.count / 20));
          setCurrentPage(searchFilters.page);
        } catch (error) {
          setError(
            "La récupération des films n'est pas possible pour le moment. Veuillez réessayer plus tard!"
          );
        } finally {
          setLoading(false);
        }
      } else {
        setMovies([]);
      }
    }, 300),
    []
  );

  // Gestion du changement dans le champ de titre
  const handleInputChange = (e) => {
    setError(null);
    const searchTerm = e.target.value;
    setTitle(searchTerm);
    debouncedSearch(searchTerm, filters);
  };

  // Gestion du changement dans les filtres
  const handleFilterChange = (e) => {
    setError(null);
    const { name, value } = e.target;
    let newValue = value;

    // Validation des scores IMDB
    if (name === "imdb_score_min" || name === "imdb_score_max") {
      newValue = Math.max(0, Math.min(10, parseFloat(value) || 0));
      if (
        name === "imdb_score_min" &&
        filters.imdb_score_max &&
        newValue > filters.imdb_score_max
      ) {
        newValue = filters.imdb_score_max;
      }
      if (
        name === "imdb_score_max" &&
        filters.imdb_score_min &&
        newValue < filters.imdb_score_min
      ) {
        newValue = filters.imdb_score_min;
      }
    }

    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: newValue,
    }));

    // Validation des années
    if (
      (name === "min_year" || name === "max_year") &&
      (newValue < 1895 || newValue > currentYear)
    )
      return;

    debouncedSearch(title, { ...filters, [name]: newValue });
  };

  // Gestion du changement de page
  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
      setFilters((prevFilters) => ({
        ...prevFilters,
        page: newPage,
      }));
      debouncedSearch(title, { ...filters, page: newPage });
    }
  };

  return (
    <div className="search-by-title">
      <h2>Rechercher par Titre</h2>
      <div className="flex items-center gap-4 mb-4">
        <input
          type="text"
          value={title}
          onChange={handleInputChange}
          placeholder="Entrer le titre du film"
          className="mb-0"
          aria-label="Rechercher un film par titre"
        />
        <button
          onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
          className="w-[180px] mb-0"
          aria-expanded={isFiltersExpanded}
          aria-controls="filter-section"
        >
          {isFiltersExpanded ? "Masquer les filtres" : "Ajouter des filtres"}
        </button>
      </div>
      {isFiltersExpanded && (
        <div
          id="filter-section"
          className="filter-section bg-gray-100 p-4 rounded-lg mb-4"
        >
          {/* Filtres de recherche */}
          <div className="flex gap-4 mb-4">
            <input
              type="number"
              name="min_year"
              value={filters.min_year}
              onChange={handleFilterChange}
              placeholder="Année minimale"
              className="flex-1"
            />
            <input
              type="number"
              name="max_year"
              value={filters.max_year}
              onChange={handleFilterChange}
              placeholder="Année maximale"
              className="flex-1"
            />
          </div>
          <div className="flex gap-4 mb-4">
            <input
              type="number"
              name="imdb_score_min"
              value={filters.imdb_score_min}
              onChange={handleFilterChange}
              placeholder="Note IMDB minimale"
              className="flex-1"
              step="0.1"
            />
            <input
              type="number"
              name="imdb_score_max"
              value={filters.imdb_score_max}
              onChange={handleFilterChange}
              placeholder="Note IMDB maximale"
              className="flex-1"
              step="0.1"
            />
          </div>
          <input
            type="text"
            name="director_contains"
            value={filters.director_contains}
            onChange={handleFilterChange}
            placeholder="Réalisateur"
          />
          <input
            type="text"
            name="actor_contains"
            value={filters.actor_contains}
            onChange={handleFilterChange}
            placeholder="Acteur"
          />
          <input
            type="text"
            name="genre_contains"
            value={filters.genre_contains}
            onChange={handleFilterChange}
            placeholder="Genre"
          />
          <select
            name="sort_by"
            value={filters.sort_by}
            onChange={handleFilterChange}
            className="mb-0"
          >
            <option value="-imdb_score">Les mieux notés</option>
            <option value="imdb_score">Les moins bien notés</option>
            <option value="title">Titre croissant</option>
            <option value="-title">Titre décroissant</option>
            <option value="-year">Le plus récent</option>
            <option value="year">Le plus vieux</option>
          </select>
        </div>
      )}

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
          {title && totalPages > 1 && (
            <nav
              className="flex justify-center gap-4 items-baseline mt-2 text-sm"
              aria-label="Pagination"
            >
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-20 ${
                  currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                }`}
                aria-label="Page précédente"
              >
                Précédent
              </button>
              <span>
                Page {currentPage} sur {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-20 ${
                  currentPage === totalPages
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

export default SearchByTitle;
