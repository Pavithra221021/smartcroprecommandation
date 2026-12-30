import React, { useState } from 'react';

const CropAdvisory: React.FC = () => {
  const [soilType, setSoilType] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);

  const getRecommendations = () => {
    const mockRecommendations = [
      { crop: 'Rice', season: 'Kharif', suitability: 95 },
      { crop: 'Wheat', season: 'Rabi', suitability: 88 },
      { crop: 'Cotton', season: 'Kharif', suitability: 82 }
    ];
    setRecommendations(mockRecommendations);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Crop Advisory</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Soil Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Soil Type</label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Select soil type</option>
              <option value="clay">Clay</option>
              <option value="sandy">Sandy</option>
              <option value="loamy">Loamy</option>
              <option value="black">Black Soil</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={getRecommendations}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Get Recommendations
            </button>
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Recommended Crops</h2>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg">{rec.crop}</h3>
                    <p className="text-gray-600">Season: {rec.season}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{rec.suitability}%</div>
                    <p className="text-sm text-gray-500">Suitability</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CropAdvisory;
