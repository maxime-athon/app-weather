import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import './App.css';

const API_KEY = '342278db27c0544fd0f70fb4073b75fc';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setError(null); // Réinitialiser les erreurs

    try {
      const response = await fetch(
        `${BASE_URL}?q=${cityName}&units=metric&lang=fr&appid=${API_KEY}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(
            "Ville non trouvée. Veuillez vérifier l'orthographe."
          );
        }
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null); // Vider les données si erreur
    }
  };

  const handleSearch = (cityName) => {
    fetchWeather(cityName);
  };

  return (
    <div className="App">
      <h1>Météo des Villes</h1>
      <SearchBar onSearch={handleSearch} />
      {error && <p className="error-message">{error}</p>}
      {weatherData && <WeatherDisplay data={weatherData} />}
    </div>
  );
}

export default App;
