import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { I18nextProvider } from 'react-i18next'
import i18n from './i18n'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import PestControl from './pages/PestControl'
import CropAdvisory from './pages/CropAdvisory'
import WeatherAlerts from './pages/WeatherAlerts'
import VoiceSupport from './pages/VoiceSupport'
import Analytics from './pages/Analytics'

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pest-control" element={<PestControl />} />
            <Route path="/crop-advisory" element={<CropAdvisory />} />
            <Route path="/weather" element={<WeatherAlerts />} />
            <Route path="/voice" element={<VoiceSupport />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>
      </Router>
    </I18nextProvider>
  )
}

export default App
