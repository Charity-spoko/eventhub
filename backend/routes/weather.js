const express = require('express');
const router = express.Router();
const axios = require('axios');

// Get weather forecast for event
router.get('/:city/:date', async (req, res) => {
  try {
    const { city, date } = req.params;
    
    // Call OpenWeatherMap API
    const response = await axios.get(
      'https://api.openweathermap.org/data/2.5/forecast',
      {
        params: {
          q: city,
          appid: process.env.WEATHER_API_KEY,
          units: 'imperial'
        }
      }
    );
    
    // Find forecast closest to event date
    const eventDate = new Date(date);
    const forecast = response.data.list.find(item => {
      const forecastDate = new Date(item.dt * 1000);
      return forecastDate.toDateString() === eventDate.toDateString();
    });
    
    if (forecast) {
      res.json({
        temp: Math.round(forecast.main.temp),
        description: forecast.weather[0].description,
        icon: forecast.weather[0].icon,
        humidity: forecast.main.humidity,
        windSpeed: forecast.wind.speed
      });
    } else {
      res.json({
        message: 'Forecast not available for this date',
        note: 'Weather forecasts are typically available 5 days in advance'
      });
    }
  } catch (error) {
    console.error('Weather API error:', error.message);
    res.status(500).json({
      error: 'Failed to fetch weather data',
      message: 'Please check your API key or try again later'
    });
  }
});

module.exports = router;