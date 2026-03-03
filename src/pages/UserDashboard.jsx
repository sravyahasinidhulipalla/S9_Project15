import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";

function UserDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getWeatherIcon = (temp) => {
    if (temp > 35) return "☀️";
    if (temp < 15) return "❄️";
    return "⛅";
  };

  const fetchWeather = async (cityName) => {
    try {
      const geoRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`
      );

      if (!geoRes.data.results) return;

      const { latitude, longitude, name, country } =
        geoRes.data.results[0];

      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&hourly=relativehumidity_2m`
      );

      const current = weatherRes.data.current_weather;

      setWeather({
        city: name,
        country: country,
        temp: current.temperature,
        wind: current.windspeed,
        humidity:
          weatherRes.data.hourly.relativehumidity_2m[0],
      });

      const daily = weatherRes.data.daily.temperature_2m_max;

      setForecast(daily.slice(0, 5));
    } catch (err) {
      console.log(err);
    }
  };

  const autoDetectLocation = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&hourly=relativehumidity_2m`
      );

      const current = weatherRes.data.current_weather;

      setWeather({
        city: "Your Location",
        country: "",
        temp: current.temperature,
        wind: current.windspeed,
        humidity:
          weatherRes.data.hourly.relativehumidity_2m[0],
      });

      setForecast(
        weatherRes.data.daily.temperature_2m_max.slice(0, 5)
      );
    });
  };

  return (
    <>
      <Navbar />

      <div className="ultimate-weather text-white text-center">

        <h2 className="mt-4">🌍 Ultimate Weather Dashboard</h2>
        <h5>{time.toLocaleTimeString()}</h5>

        {/* Search */}
        <div className="d-flex justify-content-center mt-4">
          <input
            type="text"
            className="form-control w-25 me-2 rounded-pill"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            className="btn btn-light rounded-pill me-2"
            onClick={() => fetchWeather(city)}
          >
            Search
          </button>
          <button
            className="btn btn-warning rounded-pill"
            onClick={autoDetectLocation}
          >
            Auto Detect
          </button>
        </div>

        {/* Current Weather */}
        {weather && (
          <div className="container mt-5">
            <div className="row g-4">

              <div className="col-md-3">
                <div className="glass-card">
                  <h5>{getWeatherIcon(weather.temp)} Temperature</h5>
                  <h2>{weather.temp}°C</h2>
                </div>
              </div>

              <div className="col-md-3">
                <div className="glass-card">
                  <h5>🌬 Wind</h5>
                  <h2>{weather.wind} km/h</h2>
                </div>
              </div>

              <div className="col-md-3">
                <div className="glass-card">
                  <h5>💧 Humidity</h5>
                  <h2>{weather.humidity}%</h2>
                </div>
              </div>

              <div className="col-md-3">
                <div className="glass-card">
                  <h5>📍 Location</h5>
                  <h6>{weather.city}</h6>
                </div>
              </div>

            </div>

            {/* Forecast */}
            <h4 className="mt-5">5-Day Forecast</h4>
            <div className="row mt-3">
              {forecast.map((temp, index) => (
                <div key={index} className="col-md-2">
                  <div className="glass-small">
                    <h6>Day {index + 1}</h6>
                    <h5>{temp}°C</h5>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </>
  );
}

export default UserDashboard;