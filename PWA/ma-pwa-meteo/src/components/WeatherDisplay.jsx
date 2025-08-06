import React from 'react';
import './WeatherDisplay.css'; // Pour les styles

function WeatherDisplay({ data }) {
  if (!data) return null; // Ne rien afficher si pas de données

  const { name, main, weather, wind, sys } = data;
  const temperature = main.temp.toFixed(1); // Une décimale
  const feelsLike = main.feels_like.toFixed(1);
  const description = weather[0].description;
  const iconCode = weather[0].icon;
  const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
  const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString('fr-FR');
  const sunset = new Date(sys.sunset * 1000).toLocaleTimeString('fr-FR');

  return (
    <div className="weather-display">
      <h2>Météo à {name}</h2>

      <div className="weather-main-info">
        <img src={iconUrl} alt={description} className="weather-icon" />
        <p className="temperature">{temperature}°C</p>
      </div>

      <p>Ressenti: {feelsLike}°C</p>
      <p>Conditions: {description}</p>
      <p>Humidité: {main.humidity}%</p>
      <p>Vitesse du vent: {wind.speed} m/s</p>
      <p>Lever du soleil: {sunrise}</p>
      <p>Coucher du soleil: {sunset}</p>
    </div>
  );
}

export default WeatherDisplay;
