// Weather data structure for the application
export interface WeatherData {
  temperature: number;
  weatherCode: number;
  windSpeed: number;
  humidity: number;
  isDay: number;
  city: string;
  country: string;
  description: string;
  timestamp: number;
}

// Open-Meteo API Response types
export interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    is_day: number;
    weather_code: number;
    wind_speed_10m: number;
    time: string;
  };
}