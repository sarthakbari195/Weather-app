import { WeatherData, OpenMeteoResponse } from '../types';
import { getWeatherDescription } from '../utils/helpers';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
  try {
    // Fetch Weather data only. Removed geocoding to prevent 'Failed to fetch' errors on strict networks.
    const weatherRes = await fetch(
      `${BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,is_day,precipitation,weather_code,wind_speed_10m`
    );

    if (!weatherRes.ok) throw new Error('Weather data fetch failed');
    
    const weatherData: OpenMeteoResponse = await weatherRes.json();
    
    // Generic location data as requested
    const city = "Ujjain";
    const country = `Lat: ${lat.toFixed(2)}, Lon: ${lon.toFixed(2)}`;

    return {
      temperature: weatherData.current.temperature_2m,
      weatherCode: weatherData.current.weather_code,
      windSpeed: weatherData.current.wind_speed_10m,
      humidity: weatherData.current.relative_humidity_2m,
      isDay: weatherData.current.is_day,
      description: getWeatherDescription(weatherData.current.weather_code),
      city,
      country,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};

export const getCurrentPosition = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
    } else {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    }
  });
};