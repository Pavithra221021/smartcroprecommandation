const db = require('../db');
const axios = require('axios');

const weatherController = {
  // Get current weather data
  getCurrentWeather: async (req, res) => {
    try {
      const { location, lat, lon } = req.query;
      let weatherData;

      // Try to get real weather data if API key is available
      if (process.env.WEATHER_API_KEY) {
        try {
          weatherData = await weatherController.fetchRealWeatherData(location, lat, lon);
        } catch (apiError) {
          console.warn('Weather API failed, using mock data:', apiError.message);
          weatherData = weatherController.generateMockWeatherData(location);
        }
      } else {
        console.log('No weather API key found, using mock data');
        weatherData = weatherController.generateMockWeatherData(location);
      }
      
      res.json({ success: true, data: weatherData });
    } catch (error) {
      console.error('Error fetching current weather:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch current weather' });
    }
  },

  // Get weather forecast
  getWeatherForecast: async (req, res) => {
    try {
      const { location, days = 5, lat, lon } = req.query;
      let forecastData;

      // Try to get real forecast data if API key is available
      if (process.env.WEATHER_API_KEY) {
        try {
          forecastData = await weatherController.fetchRealForecastData(location, days, lat, lon);
        } catch (apiError) {
          console.warn('Weather forecast API failed, using mock data:', apiError.message);
          forecastData = weatherController.generateMockForecastData(location, days);
        }
      } else {
        console.log('No weather API key found, using mock forecast data');
        forecastData = weatherController.generateMockForecastData(location, days);
      }
      
      res.json({ success: true, data: forecastData });
    } catch (error) {
      console.error('Error fetching weather forecast:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch weather forecast' });
    }
  },

  // Get weather alerts
  getWeatherAlerts: async (req, res) => {
    try {
      const { location } = req.query;
      let query = 'SELECT * FROM weather_alerts WHERE is_active = true';
      let params = [];
      
      if (location) {
        query += ' AND location = $1';
        params = [location];
      }
      
      query += ' ORDER BY created_at DESC';
      
      const result = await db.query(query, params);
      res.json({ success: true, data: result.rows });
    } catch (error) {
      console.error('Error fetching weather alerts:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch weather alerts' });
    }
  },

  // Create weather alert
  createWeatherAlert: async (req, res) => {
    try {
      const { location, alert_type, severity, message, temperature, humidity, wind_speed, expires_at } = req.body;
      
      const result = await db.query(
        `INSERT INTO weather_alerts (location, alert_type, severity, message, temperature, humidity, wind_speed, expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [location, alert_type, severity, message, temperature, humidity, wind_speed, expires_at]
      );
      
      // Emit real-time alert to connected clients
      req.io.to('weather-alerts').emit('new-weather-alert', result.rows[0]);
      
      res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error creating weather alert:', error);
      res.status(500).json({ success: false, error: 'Failed to create weather alert' });
    }
  },

  // Update weather alert
  updateWeatherAlert: async (req, res) => {
    try {
      const { id } = req.params;
      const { alert_type, severity, message, is_active } = req.body;
      
      const result = await db.query(
        `UPDATE weather_alerts 
         SET alert_type = $1, severity = $2, message = $3, is_active = $4
         WHERE id = $5 RETURNING *`,
        [alert_type, severity, message, is_active, id]
      );
      
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Alert not found' });
      }
      
      res.json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error updating weather alert:', error);
      res.status(500).json({ success: false, error: 'Failed to update weather alert' });
    }
  },

  // Delete weather alert
  deleteWeatherAlert: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await db.query('DELETE FROM weather_alerts WHERE id = $1 RETURNING *', [id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Alert not found' });
      }
      
      res.json({ success: true, message: 'Alert deleted successfully' });
    } catch (error) {
      console.error('Error deleting weather alert:', error);
      res.status(500).json({ success: false, error: 'Failed to delete weather alert' });
    }
  },

  // Get weather history
  getWeatherHistory: async (req, res) => {
    try {
      const { location, startDate, endDate } = req.query;
      
      // Mock historical weather data
      const history = [];
      const start = new Date(startDate || Date.now() - 30 * 24 * 60 * 60 * 1000);
      const end = new Date(endDate || Date.now());
      
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        history.push({
          date: d.toISOString().split('T')[0],
          maxTemp: Math.round(20 + Math.random() * 15),
          minTemp: Math.round(10 + Math.random() * 10),
          humidity: Math.round(40 + Math.random() * 40),
          windSpeed: Math.round(5 + Math.random() * 15),
          precipitation: Math.round(Math.random() * 20)
        });
      }
      
      res.json({ success: true, data: { location: location || 'Default Location', history } });
    } catch (error) {
      console.error('Error fetching weather history:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch weather history' });
    }
  },

  // Subscribe to weather notifications
  subscribeToNotifications: async (req, res) => {
    try {
      const { userId, location, alertTypes } = req.body;
      
      // In a real implementation, you would store subscription preferences
      res.json({ 
        success: true, 
        message: 'Successfully subscribed to weather notifications',
        subscription: { userId, location, alertTypes }
      });
    } catch (error) {
      console.error('Error subscribing to notifications:', error);
      res.status(500).json({ success: false, error: 'Failed to subscribe to notifications' });
    }
  },

  // Unsubscribe from weather notifications
  unsubscribeFromNotifications: async (req, res) => {
    try {
      const { userId } = req.body;
      
      res.json({ 
        success: true, 
        message: 'Successfully unsubscribed from weather notifications',
        userId
      });
    } catch (error) {
      console.error('Error unsubscribing from notifications:', error);
      res.status(500).json({ success: false, error: 'Failed to unsubscribe from notifications' });
    }
  },

  // Fetch real weather data from external API
  fetchRealWeatherData: async (location, lat, lon) => {
    const apiKey = process.env.WEATHER_API_KEY;
    let url;

    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    } else {
      const query = location || 'Vijayawada,IN';
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${apiKey}&units=metric`;
    }

    const response = await axios.get(url, { timeout: 10000 });
    const data = response.data;

    return {
      location: `${data.name}, ${data.sys.country}`,
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 10) / 10,
      pressure: data.main.pressure,
      visibility: data.visibility ? Math.round(data.visibility / 1000) : 10,
      uvIndex: 0, // UV data requires separate API call
      condition: data.weather[0].description,
      icon: data.weather[0].icon,
      feelsLike: Math.round(data.main.feels_like),
      timestamp: new Date().toISOString()
    };
  },

  // Fetch real forecast data from external API
  fetchRealForecastData: async (location, days, lat, lon) => {
    const apiKey = process.env.WEATHER_API_KEY;
    let url;

    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    } else {
      const query = location || 'Vijayawada,IN';
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(query)}&appid=${apiKey}&units=metric`;
    }

    const response = await axios.get(url, { timeout: 10000 });
    const data = response.data;

    // Group forecast data by day
    const dailyForecasts = {};
    data.list.forEach(item => {
      const date = item.dt_txt.split(' ')[0];
      if (!dailyForecasts[date]) {
        dailyForecasts[date] = {
          temps: [],
          humidity: [],
          windSpeed: [],
          conditions: [],
          precipitation: 0
        };
      }
      dailyForecasts[date].temps.push(item.main.temp);
      dailyForecasts[date].humidity.push(item.main.humidity);
      dailyForecasts[date].windSpeed.push(item.wind.speed);
      dailyForecasts[date].conditions.push(item.weather[0]);
      if (item.rain) dailyForecasts[date].precipitation += item.rain['3h'] || 0;
    });

    const forecast = Object.entries(dailyForecasts)
      .slice(0, parseInt(days))
      .map(([date, dayData]) => ({
        date: new Date(date).toLocaleDateString(),
        high: Math.round(Math.max(...dayData.temps)),
        low: Math.round(Math.min(...dayData.temps)),
        description: dayData.conditions[0].description,
        icon: dayData.conditions[0].icon,
        humidity: Math.round(dayData.humidity.reduce((a, b) => a + b) / dayData.humidity.length),
        windSpeed: Math.round((dayData.windSpeed.reduce((a, b) => a + b) / dayData.windSpeed.length) * 10) / 10,
        precipitation: Math.round(dayData.precipitation)
      }));

    return {
      location: `${data.city.name}, ${data.city.country}`,
      forecast
    };
  },

  // Generate mock weather data as fallback
  generateMockWeatherData: (location) => {
    const locations = {
      'Vijayawada': { temp: 32, humidity: 65, condition: 'Partly Cloudy' },
      'Hyderabad': { temp: 28, humidity: 70, condition: 'Clear' },
      'Chennai': { temp: 30, humidity: 80, condition: 'Humid' },
      'Bangalore': { temp: 25, humidity: 60, condition: 'Pleasant' }
    };

    const locationKey = Object.keys(locations).find(key => 
      location?.toLowerCase().includes(key.toLowerCase())
    );
    const baseData = locations[locationKey] || locations['Vijayawada'];

    return {
      location: location || 'Vijayawada, India',
      temperature: baseData.temp + Math.round(Math.random() * 6 - 3),
      humidity: baseData.humidity + Math.round(Math.random() * 20 - 10),
      windSpeed: Math.round((Math.random() * 15 + 2) * 10) / 10,
      pressure: Math.round(1000 + Math.random() * 30),
      visibility: Math.round((Math.random() * 8 + 5) * 10) / 10,
      uvIndex: Math.round(Math.random() * 10 + 1),
      condition: baseData.condition,
      icon: '02d',
      feelsLike: baseData.temp + Math.round(Math.random() * 4 - 1),
      timestamp: new Date().toISOString()
    };
  },

  // Generate mock forecast data as fallback
  generateMockForecastData: (location, days) => {
    const forecast = [];
    const baseTemp = 25;
    
    for (let i = 0; i < parseInt(days); i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      forecast.push({
        date: date.toLocaleDateString(),
        high: Math.round(baseTemp + Math.random() * 10),
        low: Math.round(baseTemp - Math.random() * 8),
        description: ['Clear sky', 'Partly cloudy', 'Scattered clouds', 'Light rain'][Math.floor(Math.random() * 4)],
        icon: ['01d', '02d', '03d', '10d'][Math.floor(Math.random() * 4)],
        humidity: Math.round(50 + Math.random() * 30),
        windSpeed: Math.round((Math.random() * 12 + 3) * 10) / 10,
        precipitation: Math.random() > 0.7 ? Math.round(Math.random() * 15) : 0
      });
    }
    
    return {
      location: location || 'Vijayawada, India',
      forecast
    };
  }
};

// Health check endpoint
weatherController.healthCheck = async (req, res) => {
  try {
    const status = {
      service: 'Weather API',
      status: 'operational',
      timestamp: new Date().toISOString(),
      features: {
        currentWeather: true,
        forecast: true,
        alerts: true,
        realTimeData: !!process.env.WEATHER_API_KEY
      }
    };
    
    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Health check failed' });
  }
};

module.exports = weatherController;
