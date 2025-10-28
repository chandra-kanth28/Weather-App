import React from "react";

function WeatherCard({ weather }) {
  if (!weather || !weather.main || !weather.weather || !weather.sys) {
    return null; // Avoid rendering if data isn’t complete
  }

  return (
    <div className="weather-card">
      <h2>
        {weather.name}, {weather.sys?.country}
      </h2>
      <h3>{weather.main?.temp}°C</h3>
      <p>{weather.weather[0]?.description}</p>
      <p>Humidity: {weather.main?.humidity}%</p>
      <p>Wind Speed: {weather.wind?.speed} m/s</p>
    </div>
  );
}

export default WeatherCard;
