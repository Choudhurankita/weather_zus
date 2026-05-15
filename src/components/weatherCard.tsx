import React from "react";
import type { WeatherData } from "../types/weather";
import { weatherIcons } from "../utils/weatherIcons";
import { WiDaySunny } from "react-icons/wi";

interface Props {
  weather: WeatherData;
}

const WeatherCard: React.FC<Props> = ({ weather }) => {
  const iconCode = weather.weather[0].icon;

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md text-center">

      <h2 className="text-3xl font-bold mb-2">
        {weather.name}
      </h2>

      <div className="text-7xl flex justify-center">
        {weatherIcons[iconCode] || <WiDaySunny />}
      </div>

      <h3 className="text-4xl font-bold mt-2">
        {Math.round(weather.main.temp)}°C
      </h3>

      <p className="text-gray-600 capitalize mt-2">
        {weather.weather[0].description}
      </p>

      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-500">Humidity</p>
          <p className="text-xl font-semibold">
            {weather.main.humidity}%
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-500">Wind Speed</p>
          <p className="text-xl font-semibold">
            {weather.wind.speed} km/h
          </p>
        </div>

      </div>
    </div>
  );
};

export default WeatherCard;