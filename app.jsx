import React, { useEffect, useState } from "react";

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("C"); // Celsius by default
  const [background, setBackground] = useState("bg-blue-400");

  // Convert temperature between C and F
  const convertTemp = (tempC) =>
    unit === "C" ? `${tempC.toFixed(1)} °C` : `${(tempC * 9/5 + 32).toFixed(1)} °F`;

  // Change background based on weather condition
  const setDynamicBackground = (desc) => {
    if (desc.includes("cloud")) setBackground("bg-gray-400");
    else if (desc.includes("rain")) setBackground("bg-blue-700");
    else if (desc.includes("clear")) setBackground("bg-yellow-400");
    else if (desc.includes("snow")) setBackground("bg-blue-200");
    else setBackground("bg-green-400");
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://weather-proxy.freecodecamp.rocks/api/current?lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          setWeather(data);
          setDynamicBackground(data.weather[0].description.toLowerCase());
        } catch (err) {
          console.error("Error fetching weather:", err);
        }
      });
    }
  }, []);

  if (!weather) return <div className="h-screen flex items-center justify-center">Loading Weather...</div>;

  return (
    <div className={`h-screen flex flex-col items-center justify-center text-white ${background} transition-all duration-500`}>
      <h1 className="text-3xl font-bold mb-4">🌍 Local Weather</h1>
      <h2 className="text-2xl">{weather.name}, {weather.sys.country}</h2>
      <img src={weather.weather[0].icon} alt="weather icon" className="w-20 h-20 my-3" />
      <p className="text-xl">{convertTemp(weather.main.temp)}</p>
      <p className="capitalize">{weather.weather[0].description}</p>
      <button
        className="mt-6 px-4 py-2 bg-black rounded-lg shadow"
        onClick={() => setUnit(unit === "C" ? "F" : "C")}
      >
        Toggle °C / °F
      </button>
    </div>
  );
}
