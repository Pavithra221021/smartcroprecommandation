# SmartPestControl - AI-Powered Agricultural Assistant

A comprehensive full-stack agricultural application featuring multilingual support, AI-powered pest and disease analysis, crop advisory, weather alerts with real-time notifications, and AI voice support.

## 🌟 Features

### Core Features
- **AI Pest Control**: Upload crop images for AI-powered disease detection and treatment recommendations
- **Crop Advisory**: Get crop recommendations based on soil type with detailed reasoning
- **Weather Alerts**: Real-time weather notifications with WebSocket integration
- **Voice Support**: AI voice queries with multilingual speech recognition and synthesis
- **Multilingual Support**: English, Hindi, and Telugu language support

### Technical Features
- **Frontend**: React + TypeScript + TailwindCSS
- **Backend**: Node.js + Express + Socket.io
- **Database**: PostgreSQL with Prisma ORM
- **Real-time**: WebSocket for live weather alerts
- **File Upload**: Image processing with Multer
- **Responsive Design**: Mobile-first UI design

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DATABASE_URL="postgresql://username:password@localhost:5432/smartpestcontrol"
   
   # API Keys
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key
   
   # Server Configuration
   PORT=3002
   ```

4. **Database Setup**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run database migrations (when ready)
   npx prisma db push
   ```

5. **Start Development Servers**
   
   **Frontend** (Terminal 1):
   ```bash
   npm run dev
   ```
   
   **Backend** (Terminal 2):
   ```bash
   node server.js
   ```

6. **Access the Application**
   - Frontend: http://localhost:5175 (or next available port)
   - Backend API: http://localhost:3002
   - Health Check: http://localhost:3002/health

## 📱 Application Structure

### Frontend Components
- **Navigation**: Multilingual navigation with all feature pages
- **PestControl**: AI-powered crop disease analysis
- **AIRecommendations**: Detailed treatment recommendations
- **CropAdvisory**: Soil-based crop recommendations
- **WeatherAlerts**: Real-time weather notifications
- **VoiceSupport**: Voice query processing
- **LanguageSwitcher**: Language selection component

### Backend API Endpoints
- `POST /analyzeCrop` - Crop image analysis
- `POST /recommendCrop` - Crop recommendations by soil type
- `GET /weatherAlerts` - Weather alert data
- `POST /processVoiceQuery` - Voice query processing
- `GET /health` - Health check endpoint

### Database Models
- Users, Crops, SoilTypes, CropRecommendations
- Diseases, Pesticides, DiseaseTreatments
- WeatherAlerts, UserWeatherAlerts
- VoiceQueries, VideoResources

## 🌐 Multilingual Support

The application supports three languages:
- **English** (en) - Default
- **Hindi** (hi) - हिंदी
- **Telugu** (te) - తెలుగు

Language switching is available through the LanguageSwitcher component, and all UI text, voice responses, and content are localized.

## 🔧 API Configuration

### OpenWeather API
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Add it to your `.env` file as `VITE_OPENWEATHER_API_KEY`

### Database Configuration
1. Install PostgreSQL
2. Create a database named `smartpestcontrol`
3. Update the `DATABASE_URL` in `.env` with your credentials

## 🎯 Usage Guide

### Pest Control Analysis
1. Navigate to "AI Pest Control" page
2. Upload a crop image
3. View AI analysis results with disease detection
4. Get pesticide and treatment recommendations

### Crop Advisory
1. Go to "Crop Advisory" page
2. Select your soil type
3. Get crop recommendations with reasoning
4. View market insights and growing tips

### Voice Support
1. Click on "Voice Support" in navigation
2. Click the microphone button
3. Speak your query in any supported language
4. Listen to AI response with text-to-speech

### Weather Alerts
- Real-time alerts appear as banners
- Dismissible notifications
- Location-based weather warnings

## 🔄 Real-time Features

### WebSocket Integration
- Real-time weather alerts
- Live notifications
- Location-based updates
- Automatic reconnection

## 📦 Dependencies

### Frontend
- React 18 + TypeScript
- TailwindCSS for styling
- i18next for internationalization
- Socket.io-client for real-time features
- Lucide React for icons

### Backend
- Express.js web framework
- Socket.io for WebSocket
- Multer for file uploads
- Prisma ORM for database
- Axios for HTTP requests

## 🚧 Development Status

### Completed Features ✅
- Project structure with multilingual support
- All core React components
- Backend API with mock data
- Real-time WebSocket integration
- Prisma database schema
- Voice support with Web Speech API

### Pending Features 🔄
- SMS/WhatsApp alerts integration
- Docker containerization
- Testing framework
- Production deployment
- Real AI model integration

## 🐛 Troubleshooting

### Common Issues

1. **Port Conflicts**
   - Frontend runs on port 5175 (auto-incremented if busy)
   - Backend runs on port 3002
   - Check for conflicting processes

2. **Database Connection**
   - Ensure PostgreSQL is running
   - Verify DATABASE_URL in .env
   - Run `npx prisma db push` to sync schema

3. **API Keys**
   - Ensure OpenWeather API key is valid
   - Check .env file configuration

### Development Commands
```bash
# Install dependencies
npm install

# Start frontend development server
npm run dev

# Start backend server
node server.js

# Generate Prisma client
npx prisma generate

# View database in Prisma Studio
npx prisma studio

# Lint and format code
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the troubleshooting section
- Review the API documentation
- Open an issue on GitHub

---

**SmartPestControl** - Empowering farmers with AI-driven agricultural insights! 🌾🤖
