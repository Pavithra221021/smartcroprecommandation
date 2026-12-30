import React, { useState } from 'react';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('week');

  const mockData = {
    cropHealth: [
      { name: 'Wheat', health: 85, area: 120 },
      { name: 'Rice', health: 92, area: 80 },
      { name: 'Cotton', health: 78, area: 60 }
    ],
    pestAlerts: [
      { month: 'Jan', alerts: 5 },
      { month: 'Feb', alerts: 8 },
      { month: 'Mar', alerts: 12 },
      { month: 'Apr', alerts: 6 }
    ],
    waterUsage: [
      { week: 'W1', usage: 450 },
      { week: 'W2', usage: 380 },
      { week: 'W3', usage: 520 },
      { week: 'W4', usage: 410 }
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Analytics Dashboard</h1>
      
      <div className="mb-6">
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-green-600">85%</div>
          <div className="text-sm text-gray-600">Avg Crop Health</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-blue-600">31</div>
          <div className="text-sm text-gray-600">Pest Alerts</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-cyan-600">1,760</div>
          <div className="text-sm text-gray-600">Water Usage (L)</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-purple-600">260</div>
          <div className="text-sm text-gray-600">Total Area (acres)</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Crop Health Status</h2>
          <div className="space-y-4">
            {mockData.cropHealth.map((crop, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{crop.name}</span>
                  <span className="text-sm text-gray-600">{crop.health}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      crop.health >= 80 ? 'bg-green-500' : 
                      crop.health >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${crop.health}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">{crop.area} acres</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Activities</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
              <div className="text-red-500">🐛</div>
              <div className="flex-1">
                <div className="font-medium text-sm">Pest detected in Wheat field</div>
                <div className="text-xs text-gray-500">2 hours ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
              <div className="text-blue-500">💧</div>
              <div className="flex-1">
                <div className="font-medium text-sm">Irrigation completed</div>
                <div className="text-xs text-gray-500">5 hours ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
              <div className="text-green-500">🌱</div>
              <div className="flex-1">
                <div className="font-medium text-sm">Fertilizer applied to Rice</div>
                <div className="text-xs text-gray-500">1 day ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
