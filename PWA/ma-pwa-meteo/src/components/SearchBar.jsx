import React, { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const [inputCity, setInputCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputCity);
    // setInputCity(''); // Optionnel: vider le champ après recherche
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Entrez le nom d'une ville"
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-button">
        Rechercher
      </button>
    </form>
  );
}

export default SearchBar;
