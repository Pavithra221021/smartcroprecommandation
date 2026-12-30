import React from 'react';
import { useTranslation } from 'react-i18next';

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {t('app.title')}
        </h1>
        <p className="text-xl text-gray-600">
          AI-powered agricultural assistance for modern farming
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="text-green-600 text-3xl mb-4">🌱</div>
          <h3 className="text-xl font-semibold mb-2">Pest Control</h3>
          <p className="text-gray-600">AI-powered pest detection and treatment recommendations</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="text-blue-600 text-3xl mb-4">🌾</div>
          <h3 className="text-xl font-semibold mb-2">Crop Advisory</h3>
          <p className="text-gray-600">Smart crop recommendations based on soil and weather</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="text-yellow-600 text-3xl mb-4">☀️</div>
          <h3 className="text-xl font-semibold mb-2">Weather Alerts</h3>
          <p className="text-gray-600">Real-time weather updates and farming alerts</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="text-purple-600 text-3xl mb-4">🎤</div>
          <h3 className="text-xl font-semibold mb-2">Voice Support</h3>
          <p className="text-gray-600">Multilingual voice assistance for farmers</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="text-red-600 text-3xl mb-4">📊</div>
          <h3 className="text-xl font-semibold mb-2">Analytics</h3>
          <p className="text-gray-600">Comprehensive farming insights and reports</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="text-indigo-600 text-3xl mb-4">💧</div>
          <h3 className="text-xl font-semibold mb-2">Irrigation</h3>
          <p className="text-gray-600">Smart irrigation scheduling and water management</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
