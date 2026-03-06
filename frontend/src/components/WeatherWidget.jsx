import React, { useState, useEffect } from 'react';
import api from '../services/api';

const WeatherWidget = ({ city, date }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await api.get(`/api/weather/${city}/${date}`);
        setWeather(response.data);
      } catch (error) {
        console.error('Failed to fetch weather');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city, date]);

  if (loading) return <p>Loading weather...</p>;
  if (!weather || !weather.temp) return null;

  return (
    <div style={{
      backgroundColor: '#dbeafe',
      padding: '1rem',
      borderRadius: '8px',
      marginTop: '1rem'
    }}>
      <h4 style={{ margin: '0 0 0.5rem 0' }}>Expected Weather</h4>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
          style={{ width: '60px', height: '60px' }}
        />
        <div>
          <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>
            {weather.temp}°F
          </p>
          <p style={{ margin: 0, textTransform: 'capitalize' }}>
            {weather.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;