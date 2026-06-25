import { useEffect, useState } from "react";
import { getWeather, getWeatherByCoords } from "../services/weatherApi";

function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let active = true;

    const loadFallback = () => {
      getWeather().then((data) => {
        if (active) setWeather(data);
      });
    };

    if (!navigator.geolocation) {
      loadFallback();
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          getWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          ).then((data) => {
            if (active) setWeather(data);
          });
        },
        loadFallback,
        { timeout: 4000 }
      );
    }

    return () => {
      active = false;
    };
  }, []);

  if (!weather) {
    return <article className="weather-card">Loading weather...</article>;
  }

  const condition = weather.weather?.[0];
  const now = new Date();

  return (
    <article className="weather-card">
      <header>
        <span>{now.toLocaleDateString("en-IN")}</span>
        <span>{now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
      </header>
      <div className="weather-content">
        <div className="weather-condition">
          <strong>{condition?.main === "Rain" ? "☔" : "☁"}</strong>
          <span>{condition?.description || "Clear sky"}</span>
        </div>
        <div className="weather-temp">
          {Math.round(weather.main.temp)}&deg;C
          <small>{weather.name}</small>
        </div>
        <div className="weather-stats">
          <span>{weather.wind.speed} km/h Wind</span>
          <span>{weather.main.pressure} mbar Pressure</span>
          <span>{weather.main.humidity}% Humidity</span>
        </div>
      </div>
    </article>
  );
}

export default WeatherWidget;
