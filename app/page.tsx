"use client";
import { useEffect, useState } from "react";

const API_KEY = "675f98e4228940609d071311260802";

export default function Home() {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (city.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${encodeURIComponent(city)}`
        );
        const json = await res.json();
        setSuggestions(json);
      } catch {
        setSuggestions([]);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [city]);

  const fetchWeather = async (selectedCity?: string) => {
    const cityName = selectedCity || city;
    if (!cityName.trim()) return;

    setLoading(true);
    setError("");
    setSuggestions([]);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(cityName)}`
      );
      const json = await res.json();
      json.error ? setError(json.error.message) : setData(json);
    } catch {
      setError("Network error");
    }
    setLoading(false);
  };

  
  const getBackground = () => {
    if (!data) {
      return "url('https://www.howitworksdaily.com/wp-content/uploads/2020/05/sky-4237062_1920.jpg')";
    }

    const temp = data.current.temp_c;

    
    if (temp <= 10) {
      return "url('https://tse3.mm.bing.net/th/id/OIP.KYeUX78evql9Whj7eaC-7AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3')";
    }

   
    if (temp >= 30) {
      return "url('https://cdn.shopify.com/s/files/1/1772/0301/products/TH_142.jpg?v=1575938664')";
    }

    return "url('https://thumbs.dreamstime.com/b/natural-sky-texture-featuring-soft-blue-clouds-ideal-backgrounds-atmospheric-imagery-natural-blue-cloudy-sky-background-367009014.jpg')";
  };

  return (
    <main
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center px-4"
      style={{ backgroundImage: getBackground() }}
      
    >
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl p-6 text-white">
        <h1 className="text-3xl font-bold text-center mb-1">
          Weather App
        </h1>

        <p className="text-center text-gray-200 mb-5">
          Clean sky-based UI
        </p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search any city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full px-5 py-4 rounded-full bg-white text-black text-lg
                     focus:outline-none focus:ring-4 focus:ring-white/60"
        />

        {/* Dropdown */}

       {suggestions.length > 0 && (
          <ul className="bg-white text-black rounded-2xl mt-2 max-h-44 overflow-y-auto shadow-lg">
            {suggestions.map((item, i) => (
              <li
                key={i}
                onClick={() => {
                  const name = `${item.name}, ${item.country}`;
                  setCity(name);
                  fetchWeather(name);
                }}
                className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {item.name}, {item.region}, {item.country}
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={() => fetchWeather()}
          className="w-full mt-4 py-4 rounded-full text-lg font-semibold bg-black/70 hover:bg-black/80"
        >
          Get Weather
        </button>

        {loading && <p className="mt-4 text-center">Loading...</p>}
        {error && <p className="mt-4 text-center text-red-300">{error}</p>}

        {data && (
          <div className="mt-6 text-center">
            <h2 className="text-2xl font-semibold">
              {data.location.name}, {data.location.country}
            </h2>

            <img
              src={data.current.condition.icon}
              alt="icon"
              className="mx-auto my-3"
            />

            <p className="text-6xl font-bold">
              {data.current.temp_c}°
            </p>

            <p className="text-gray-200 capitalize mb-6">
              {data.current.condition.text}
            </p>

            {/* Weather Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/80 rounded-2xl p-4">
                💧 Humidity
                <p className="text-xl font-semibold">{data.current.humidity}%</p>
              </div>

              <div className="bg-slate-900/80 rounded-2xl p-4">
                🌬 Wind
                <p className="text-xl font-semibold">{data.current.wind_kph} km/h</p>
              </div>

              <div className="bg-slate-900/80 rounded-2xl p-4">
                🌡 Feels Like
                <p className="text-xl font-semibold">{data.current.feelslike_c}°</p>
              </div>

              <div className="bg-slate-900/80 rounded-2xl p-4">
                👁 Visibility
                <p className="text-xl font-semibold">{data.current.vis_km} km</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
