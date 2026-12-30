import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const PestControl: React.FC = () => {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;
    
    setLoading(true);
    try {
      // Mock analysis - replace with actual API call
      setTimeout(() => {
        setAnalysis({
          disease: 'Leaf Blight',
          confidence: 0.85,
          treatment: 'Apply copper-based fungicide and remove infected leaves',
          severity: 'Moderate'
        });
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Analysis failed:', error);
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Pest Control & Disease Detection</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Upload Crop Image</h2>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            {selectedImage ? (
              <div>
                <img src={selectedImage} alt="Crop" className="max-h-64 mx-auto mb-4" />
                <button
                  onClick={analyzeImage}
                  disabled={loading}
                  className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                >
                  {loading ? 'Analyzing...' : 'Analyze Image'}
                </button>
              </div>
            ) : (
              <div>
                <div className="text-gray-400 mb-4">📷</div>
                <p className="text-gray-600 mb-4">Upload an image of your crop for disease analysis</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="bg-blue-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-blue-700"
                >
                  Choose Image
                </label>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
          
          {analysis ? (
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold">Disease Detected:</h3>
                <p>{analysis.disease}</p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold">Confidence:</h3>
                <p>{(analysis.confidence * 100).toFixed(1)}%</p>
              </div>
              
              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-semibold">Severity:</h3>
                <p>{analysis.severity}</p>
              </div>
              
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-semibold">Recommended Treatment:</h3>
                <p>{analysis.treatment}</p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">Upload an image to see analysis results</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PestControl;
