import React, { useState, useEffect } from 'react';

interface WeatherAlert {
  id: number;
  type: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
  time: string;
}

const WeatherAlerts: React.FC = () => {
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [currentWeather, setCurrentWeather] = useState({
    temperature: 28,
    humidity: 65,
    rainfall: 0,
    windSpeed: 12
  });

  useEffect(() => {
    // Mock weather data
    const mockAlerts: WeatherAlert[] = [
      {
        id: 1,
        type: 'Rainfall',
        message: 'Heavy rainfall expected in next 24 hours',
        severity: 'high',
        time: '2 hours ago'
      },
      {
        id: 2,
        type: 'Temperature',
        message: 'Temperature drop expected tonight',
        severity: 'medium',
        time: '4 hours ago'
      }
    ];
    setAlerts(mockAlerts);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Weather Alerts</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Current Weather</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded">
              <div className="text-2xl font-bold text-blue-600">{currentWeather.temperature}°C</div>
              <div className="text-sm text-gray-600">Temperature</div>
            </div>
            <div className="bg-green-50 p-4 rounded">
              <div className="text-2xl font-bold text-green-600">{currentWeather.humidity}%</div>
              <div className="text-sm text-gray-600">Humidity</div>
            </div>
            <div className="bg-cyan-50 p-4 rounded">
              <div className="text-2xl font-bold text-cyan-600">{currentWeather.rainfall}mm</div>
              <div className="text-sm text-gray-600">Rainfall</div>
            </div>
            <div className="bg-purple-50 p-4 rounded">
              <div className="text-2xl font-bold text-purple-600">{currentWeather.windSpeed}km/h</div>
              <div className="text-sm text-gray-600">Wind Speed</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Weather Alerts</h2>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-4 ${getSeverityColor(alert.severity)}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{alert.type}</h3>
                    <p className="text-sm mt-1">{alert.message}</p>
                  </div>
                  <span className="text-xs opacity-75">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherAlerts;
