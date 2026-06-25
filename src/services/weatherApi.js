import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

export const fallbackWeather = {
  name: "Hyderabad",
  main: {
    temp: 24,
    humidity: 83,
    pressure: 1010,
  },
  wind: {
    speed: 3.7,
  },
  weather: [
    {
      main: "Rain",
      description: "Heavy rain",
      icon: "11d",
    },
  ],
};

export const getWeather = async (city = "Hyderabad") => {
  if (!API_KEY) return fallbackWeather;

  try {
    const response = await weatherClient.get("/weather", {
      params: {
        q: city,
        units: "metric",
        appid: API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Weather Error:", error);
    return fallbackWeather;
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  if (!API_KEY) return fallbackWeather;

  try {
    const response = await weatherClient.get("/weather", {
      params: {
        lat,
        lon,
        units: "metric",
        appid: API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Weather location error:", error);
    return fallbackWeather;
  }
};
