import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudFog, 
  CloudDrizzle,
  Moon
} from 'lucide-react';

// Map WMO codes to human-readable descriptions
export const getWeatherDescription = (code: number): string => {
  const codes: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return codes[code] || 'Unknown';
};

// Map WMO codes to Lucide icons
export const getWeatherIcon = (code: number, isDay: boolean = true) => {
  const props = { className: "w-full h-full" };
  
  if (code === 0 || code === 1) return isDay ? <Sun {...props} className="w-full h-full text-yellow-400" /> : <Moon {...props} className="w-full h-full text-blue-200" />;
  if (code === 2) return <Cloud {...props} className="w-full h-full text-gray-300" />;
  if (code === 3) return <Cloud {...props} className="w-full h-full text-gray-400" />;
  if (code === 45 || code === 48) return <CloudFog {...props} className="w-full h-full text-slate-400" />;
  if (code >= 51 && code <= 57) return <CloudDrizzle {...props} className="w-full h-full text-blue-300" />;
  if (code >= 61 && code <= 67) return <CloudRain {...props} className="w-full h-full text-blue-500" />;
  if (code >= 71 && code <= 77) return <CloudSnow {...props} className="w-full h-full text-white" />;
  if (code >= 80 && code <= 82) return <CloudRain {...props} className="w-full h-full text-blue-600" />;
  if (code >= 85 && code <= 86) return <CloudSnow {...props} className="w-full h-full text-white" />;
  if (code >= 95) return <CloudLightning {...props} className="w-full h-full text-yellow-500" />;

  return <Sun {...props} />;
};

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};
