import React, { useEffect, useState } from "react";
import Loader from "./components/Loader";
import SearchByGenre from "./components/SearchByGenre";
import SearchByTitle from "./components/SearchByTitle";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation d'un temps de latence pour le chargement
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader className="h-screen" />;
  }

  return (
    <div className="App max-w-screen-lg mx-auto p-4">
      <h1 className="text-center">Recherche de films</h1>
      <SearchByTitle />
      <SearchByGenre />
    </div>
  );
}

export default App;
