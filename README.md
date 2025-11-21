# Zenith Weather Dashboard

A modern, intelligent weather dashboard built with React, TypeScript, and Tailwind CSS. It combines real-time meteorological data from Open-Meteo with witty, personalized insights powered by Google's Gemini AI.

![Zenith Weather](https://placehold.co/1200x630/111827/3b82f6?text=Zenith+Weather+Dashboard)

## Features

*   **Real-time Weather Data**: Fetches current temperature, humidity, wind speed, and weather conditions from the Open-Meteo API.
*   **AI-Powered Insights**: Uses Google Gemini 2.5 Flash to generate witty, one-sentence summaries and clothing recommendations based on the current weather.
*   **Glassmorphism Design**: A sleek, modern UI with ambient background animations and glass-effect cards.
*   **Geolocation Support**: Automatically detects user location (defaults to Ujjain if permission is denied).
*   **Auto-Refresh**: Updates data automatically every 5 minutes.
*   **Responsive**: Fully responsive design optimized for both desktop and mobile screens.

## Tech Stack

*   **Frontend**: React 19, TypeScript
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **State Management**: React Hooks (useState, useEffect, useCallback)
*   **APIs**:
    *   [Open-Meteo](https://open-meteo.com/) (Free weather data, no API key required)
    *   [Google Gemini API](https://ai.google.dev/) (Generative AI for insights)

## Getting Started

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/zenith-weather.git
    cd zenith-weather
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  **Configuration**:
    The application requires a Google Gemini API key for the AI insights feature.
    
    Create a `.env` file in the root directory:
    ```env
    API_KEY=your_google_gemini_api_key
    ```
    
    *Note: The Open-Meteo API is free and does not require a key.*

4.  Start the development server:
    ```bash
    npm start
    ```

## Project Structure

*   `src/components`: Reusable UI components (WeatherDashboard, Spinner).
*   `src/services`: API integration logic (WeatherService, GeminiService).
*   `src/utils`: Helper functions for data formatting and icon mapping.
*   `src/types.ts`: TypeScript interfaces for type safety.

## License

This project is open source and available under the [MIT License](LICENSE).
