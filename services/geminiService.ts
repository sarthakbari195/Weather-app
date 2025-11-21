import { GoogleGenAI } from "@google/genai";
import { WeatherData } from '../types';

const apiKey = process.env.API_KEY || '';

export const generateWeatherInsight = async (weather: WeatherData): Promise<string> => {
  if (!apiKey) {
    return "AI insights unavailable (Missing API Key)";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Current weather in ${weather.city}, ${weather.country}:
      - Temperature: ${weather.temperature}°C
      - Condition: ${weather.description}
      - Humidity: ${weather.humidity}%
      - Wind: ${weather.windSpeed} km/h
      - Time of day: ${weather.isDay ? 'Day' : 'Night'}

      Write a short, witty, and helpful 1-sentence summary of this weather for a dashboard user. 
      Include a brief clothing recommendation if relevant. Be personable.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
      }
    });

    return response.text || "Unable to generate insight.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fail gracefully without crashing the app
    return "AI brain freeze. Check back later.";
  }
};
