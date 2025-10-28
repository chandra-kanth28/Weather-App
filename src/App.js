import React, { useState } from "react";
import SearchBox from "./Components/SearchBox";
import WeatherCard from "./Components/WeatherCard";

const API_KEY = "387039cb84606a6e6449cc745c3160b5"; 

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod === "404") {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Failed to fetch weather data");
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">🌤️ Weather App</h1>
      <SearchBox onSearch={fetchWeather} />
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
