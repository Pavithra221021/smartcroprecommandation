import React, { useState } from 'react';

const VoiceSupport: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [language, setLanguage] = useState('en');

  const startListening = () => {
    setIsListening(true);
    // Mock voice recognition
    setTimeout(() => {
      setTranscript('What fertilizer should I use for wheat crops?');
      setIsListening(false);
      setResponse('For wheat crops, I recommend using urea-based fertilizers with NPK ratio of 20:20:20. Apply during the tillering stage for best results.');
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Voice Support</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Voice Assistant</h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="te">తెలుగు</option>
            </select>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
            <div className={`text-6xl mb-4 ${isListening ? 'animate-pulse' : ''}`}>
              🎤
            </div>
            
            {isListening ? (
              <div>
                <p className="text-green-600 font-semibold mb-4">Listening...</p>
                <button
                  onClick={stopListening}
                  className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
                >
                  Stop
                </button>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 mb-4">Click to start voice input</p>
                <button
                  onClick={startListening}
                  className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                >
                  Start Listening
                </button>
              </div>
            )}
          </div>

          {transcript && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h3 className="font-semibold text-blue-800 mb-2">You said:</h3>
              <p className="text-blue-700">{transcript}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">AI Response</h2>
          
          {response ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-800 mb-2">Assistant says:</h3>
              <p className="text-green-700">{response}</p>
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">
              <div className="text-4xl mb-4">🤖</div>
              <p>Ask a question about farming, crops, or agriculture</p>
            </div>
          )}

          <div className="mt-6">
            <h3 className="font-semibold mb-3">Common Questions:</h3>
            <div className="space-y-2">
              <button className="w-full text-left bg-gray-50 hover:bg-gray-100 p-3 rounded border">
                What fertilizer should I use for rice?
              </button>
              <button className="w-full text-left bg-gray-50 hover:bg-gray-100 p-3 rounded border">
                How much water do wheat crops need?
              </button>
              <button className="w-full text-left bg-gray-50 hover:bg-gray-100 p-3 rounded border">
                What pesticides are safe for organic farming?
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceSupport;
