import { create } from "zustand";
import { getWeatherByCity } from "../api/weather.api";
import type { WeatherData } from "../types/weather";

interface WeatherState {
  weather: WeatherData | null;
  loading: boolean;
  error: string;

  fetchWeather: (city: string) => Promise<void>;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  weather: null,
  loading: false,
  error: "",

  fetchWeather: async (city: string) => {
    try {
      set({ loading: true, error: "" });

      const data = await getWeatherByCity(city);

      set({
        weather: data,
        loading: false,
      });
    } catch (err) {
      console.log(err)
      set({
        error: "City not found",
        loading: false,
        weather: null,
      });
    }
  },
}));