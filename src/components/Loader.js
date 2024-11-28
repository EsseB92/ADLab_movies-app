import PropTypes from "prop-types";
import React from "react";

function Loader({ className }) {
  return (
    // Conteneur principal pour centrer le loader verticalement et horizontalement
    <div
      className={`flex justify-center items-center ${className}`}
      role="alert"
      aria-live="assertive"
    >
      <div
        className="animate-spin rounded-full h-32 w-32 border-8 border-t-4 border-b-4 border-transparent border-l-green-700 border-r-blue-700"
        role="img"
        aria-label="Chargement en cours"
      ></div>
    </div>
  );
}

// Types des propriétés
Loader.propTypes = {
  className: PropTypes.string,
};

// Valeurs par défaut
Loader.defaultProps = {
  className: "",
};

export default Loader;
