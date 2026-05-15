import React, { useEffect } from "react";
import SearchBar from "./components/searchBar";
import WeatherCard from "./components/weatherCard";
import { useWeatherStore } from "./store/weatherIcons";

const App: React.FC = () => {
  const { weather, loading, error, fetchWeather } = useWeatherStore();

  useEffect(() => {
    fetchWeather("Kolkata");
  }, [fetchWeather]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">
        
        <h1 className="text-3xl font-bold text-center mb-6">
          Weather App
        </h1>
        <SearchBar />

        {loading && (
          <p className="text-center mt-4">Loading weather...</p>
        )}

  
        {error && (
          <p className="text-center text-red-500 mt-4">{error}</p>
        )}

        {weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
};

export default App;