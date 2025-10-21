import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getWeather = async (city: string) => {
  try {
    const response = await api.get(`/${city}`);
    return response.data;
  } catch (error) {
    throw new Error('Unable to fetch weather data');
  }
};
