import { useState } from "react";
import { useWeatherStore } from "../store/weatherIcons";

const SearchBar = () => {
  const [city, setCity] = useState("");

  const fetchWeather = useWeatherStore(
    (state) => state.fetchWeather
  );

  const handleSearch = () => {
    if (!city.trim()) return;

    fetchWeather(city);
    setCity("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-3 rounded-lg w-full outline-none"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-5 rounded-lg"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;