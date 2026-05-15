import { api } from "./api";

const API_KEY = import.meta.env.VITE_API_KEY;

export const getWeatherByCity = async (city: string) => {
  const response = await api.get(
    `/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  return response.data;
};