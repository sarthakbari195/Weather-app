import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Wind, Droplets, MapPin, Info } from 'lucide-react';
import { WeatherData } from '../types';
import { fetchWeatherData, getCurrentPosition } from '../services/weatherService';
import { generateWeatherInsight } from '../services/geminiService';
import { getWeatherIcon, formatTime } from '../utils/helpers';
import { Spinner } from './Spinner';

const DEFAULT_LOCATION = { lat: 23.1765, lon: 75.7885 }; // Ujjain

export const WeatherDashboard: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);

  // Function to update document title
  const updateTitle = (temp: number, city: string) => {
    document.title = `${Math.round(temp)}°C in ${city} | Zenith Weather`;
  };

  // Core data fetching logic
  const loadData = useCallback(async () => {
    if (!coords) return;
    
    setLoading(true);
    setError(null);
    setAiInsight(''); // Reset insight on new fetch

    try {
      const data = await fetchWeatherData(coords.lat, coords.lon);
      setWeather(data);
      updateTitle(data.temperature, data.city);
      
      // Fetch AI insight independently so it doesn't block the main UI
      setAiLoading(true);
      generateWeatherInsight(data)
        .then(insight => setAiInsight(insight))
        .finally(() => setAiLoading(false));

    } catch (err) {
      setError("Failed to fetch weather data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [coords]);

  // Initial setup: Get Location
  useEffect(() => {
    const initLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      } catch (err) {
        console.warn("Geolocation denied or failed, using default:", err);
        setCoords(DEFAULT_LOCATION);
      }
    };
    initLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Trigger loadData when coords change
  useEffect(() => {
    if (coords) {
      loadData();
    }
  }, [coords, loadData]);

  // Auto-refresh interval (5 minutes)
  useEffect(() => {
    if (!coords) return;
    const intervalId = setInterval(() => {
      console.log("Auto-refreshing weather data...");
      loadData();
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(intervalId);
  }, [coords, loadData]);

  if (!coords && loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error && !weather) {
    return (
      <div className="glass-dark p-8 rounded-2xl text-center max-w-md mx-auto border border-red-500/30">
        <div className="text-red-400 mb-4">
           <Info className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Unable to Connect</h3>
        <p className="text-gray-300 mb-6">{error}</p>
        <button 
          onClick={loadData}
          className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-all duration-200"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Top Controls */}
      <div className="flex justify-between items-center mb-6 px-2">
        <div className="flex items-center text-gray-300 text-sm">
          <MapPin className="w-4 h-4 mr-1 text-blue-400" />
          {coords ? `${coords.lat.toFixed(2)}, ${coords.lon.toFixed(2)}` : 'Locating...'}
        </div>
        <button 
          onClick={loadData}
          disabled={loading}
          className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Main Weather Card */}
      <div className="glass rounded-3xl p-8 md:p-12 mb-6 relative overflow-hidden transition-all duration-500">
        {loading && !weather ? (
           <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 z-20">
             <Spinner />
           </div>
        ) : null}

        {weather && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            
            {/* Left Col: Main Stats */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold tracking-wider uppercase border border-blue-500/20">
                  Current
                </span>
                <span className="text-gray-400 text-xs">
                  Updated: {formatTime(weather.timestamp)}
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-1 tracking-tight">
                {weather.city}
              </h2>
              <p className="text-xl text-gray-400 font-light mb-8">{weather.country}</p>
              
              <div className="flex items-center justify-center md:justify-start">
                <span className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 tracking-tighter">
                  {Math.round(weather.temperature)}°
                </span>
              </div>
              <p className="text-2xl font-medium text-blue-300 mt-2 capitalize">
                {weather.description}
              </p>
            </div>

            {/* Right Col: Visuals & Details */}
            <div className="flex flex-col space-y-6">
              {/* Icon Container */}
              <div className="w-48 h-48 mx-auto md:ml-auto drop-shadow-2xl filter">
                {getWeatherIcon(weather.weatherCode, !!weather.isDay)}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <Droplets className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-wider">Humidity</span>
                  </div>
                  <span className="text-2xl font-semibold text-white">{weather.humidity}%</span>
                </div>
                
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <Wind className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-wider">Wind</span>
                  </div>
                  <span className="text-2xl font-semibold text-white">{weather.windSpeed} <span className="text-sm text-gray-400">km/h</span></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Insight Section */}
      {weather && (
        <div className="glass-dark rounded-2xl p-6 border-l-4 border-purple-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-24 h-24 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-2h2zm0-4h-2V7h2z"/>
            </svg>
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
            <span className="mr-2 text-2xl">✨</span> AI Forecast Insight
          </h3>
          
          <div className="min-h-[60px] text-gray-300 leading-relaxed">
            {aiLoading ? (
              <div className="flex items-center space-x-2 animate-pulse text-purple-300">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce animation-delay-200"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce animation-delay-400"></div>
                <span>Analyzing atmospheric data...</span>
              </div>
            ) : (
              <p className="italic">"{aiInsight || "Weather data analyzed."}"</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};