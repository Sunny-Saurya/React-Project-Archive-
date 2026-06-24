import React, { useEffect, useState } from "react";

const WeatherCard = () => {
  const [city, setCity] = useState("Delhi");
  const [search, setSearch] = useState("Delhi");
  const [weather, setWeather] = useState(null);

  const API_KEY = import.meta.env.VITE_API_KEY;

  const getData = async () => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        alert("City not found!");
        return;
      }

      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  useEffect(() => {
    getData();
  }, [city]);

  const handleInputField = (e) => {
    setSearch(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    setCity(search);
  };

  const currDate = new Date();

  const formattedDate = currDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (!weather) {
    return (
      <div className="w-[400px] h-[500px] rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl flex items-center justify-center text-white text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="w-[400px] rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-6 text-white">
      {/* Date */}
      <div className="text-center mb-4">
        <p className="text-sm text-gray-200">{formattedDate}</p>
      </div>

      {/* City */}
      <h1 className="text-center text-4xl font-bold mb-4">
        {weather.name}
      </h1>

      {/* Weather Icon */}
      <div className="flex justify-center mb-4">
        <img
          className="w-28 h-28"
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="weather-icon"
        />
      </div>

      {/* Temperature */}
      <div className="text-center">
        <h2 className="text-6xl font-bold">
          {Math.round(weather.main.temp)}°
        </h2>

        <p className="text-xl text-gray-200 mt-2">
          {weather.weather[0].main}
        </p>
      </div>

      {/* Weather Details */}
      <div className="flex justify-between mt-8 bg-white/10 rounded-2xl p-4">
        <div className="text-center">
          <p className="text-sm text-gray-300">Humidity</p>
          <h4 className="font-semibold">
            {weather.main.humidity}%
          </h4>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-300">Wind</p>
          <h4 className="font-semibold">
            {weather.wind.speed} km/h
          </h4>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-300">Feels Like</p>
          <h4 className="font-semibold">
            {Math.round(weather.main.feels_like)}°
          </h4>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={handleInputField}
          placeholder="Search city..."
          className="flex-1 px-4 py-3 rounded-xl bg-white/20 placeholder-gray-200 text-white outline-none"
        />

        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:scale-105 transition"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default WeatherCard;