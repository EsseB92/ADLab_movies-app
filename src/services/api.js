const API_URL = "https://test.ad-lab.ovh/api/v1";

/* Récupère les films par titre et selon plusieurs filtres */
export const fetchMoviesByTitle = async (queryString) => {
  const response = await fetch(`${API_URL}/titles/?${queryString}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

/* Récupère les films par genre avec des options de tri et de pagination */
export const fetchMoviesByGenre = async (
  genre,
  sortParam,
  resultsPerPage,
  page
) => {
  const response = await fetch(
    `${API_URL}/titles/?genre=${genre}&sort_by=${sortParam}&page_size=${resultsPerPage}&page=${page}`
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

/* Récupère tous les genres disponibles */
export const fetchGenres = async () => {
  let allGenres = [];
  let page = 1;
  let hasMorePages = true; // Y-a-t-il une page suivante ?

  while (hasMorePages) {
    const response = await fetch(`${API_URL}/genres/?page=${page}`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    allGenres = allGenres.concat(data.results); // Ajoute les genres de la page actuelle

    // Vérifie s'il y a une page suivante
    hasMorePages = !!data.next;
    page++;
  }

  return { results: allGenres };
};
