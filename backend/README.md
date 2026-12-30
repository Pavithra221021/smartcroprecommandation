# SmartPestControl Backend API

A comprehensive Node.js backend API for the SmartPestControl agricultural application, providing endpoints for pest detection, crop management, weather monitoring, irrigation control, and analytics.

## 🚀 Features

- **Pest Control & Disease Detection**: AI-powered crop analysis with image upload
- **Weather Monitoring**: Real-time weather alerts and forecasting
- **Irrigation Management**: Automated scheduling and control systems
- **Crop Advisory**: Soil-based crop recommendations
- **Voice Support**: Multilingual voice query processing
- **Analytics Dashboard**: Comprehensive farming metrics and insights
- **Real-time Notifications**: WebSocket-based live updates

## 📁 Project Structure

```
backend/
├── server.js              # Main entry point
├── db.js                  # PostgreSQL connection
├── package.json           # Dependencies and scripts
├── routes/                # API route definitions
│   ├── irrigation.js      # Irrigation management
│   ├── weather.js         # Weather data and alerts
│   ├── pestcontrol.js     # Pest detection and analysis
│   ├── recommend.js       # Crop and treatment recommendations
│   ├── voice.js           # Voice processing
│   └── analytics.js       # Analytics and reporting
├── controllers/           # Business logic
│   ├── irrigationController.js
│   ├── weatherController.js
│   ├── pestController.js
│   ├── recommendController.js
│   ├── voiceController.js
│   └── analyticsController.js
├── models/                # Database models
│   └── index.js           # Database schemas and operations
└── uploads/               # File storage for images
```

## 🛠 Installation

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Setup**
   Create a `.env` file in the backend directory:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=smartpestcontrol
   DB_USER=postgres
   DB_PASSWORD=your_password

   # Server Configuration
   PORT=3002
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173

   # JWT Configuration (optional)
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=24h
   ```

3. **Database Setup**
   - Install PostgreSQL
   - Create database: `createdb smartpestcontrol`
   - Tables will be created automatically on first run

## 🚀 Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3002`

## 📡 API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)
- `POST /api/auth/change-password` - Change password (Protected)
- `POST /api/auth/logout` - User logout (Protected)

### Irrigation Management
- `GET /api/irrigation/schedules` - Get irrigation schedules
- `POST /api/irrigation/schedules` - Create irrigation schedule
- `PUT /api/irrigation/schedules/:id` - Update schedule
- `DELETE /api/irrigation/schedules/:id` - Delete schedule
- `POST /api/irrigation/start/:id` - Start irrigation
- `POST /api/irrigation/stop/:id` - Stop irrigation

### Weather Services
- `GET /api/weather/current` - Current weather data
- `GET /api/weather/forecast` - Weather forecast
- `GET /api/weather/alerts` - Weather alerts
- `POST /api/weather/alerts` - Create weather alert

### Pest Control
- `POST /api/pest-control/analyze` - Analyze crop image
- `GET /api/pest-control/detections` - Detection history
- `GET /api/pest-control/treatments/:diseaseId` - Treatment recommendations
- `POST /api/pest-control/report` - Report pest sighting

### Recommendations
- `POST /api/recommendations/crops` - Get crop recommendations
- `POST /api/recommendations/fertilizers` - Fertilizer recommendations
- `GET /api/recommendations/seasonal` - Seasonal recommendations
- `GET /api/recommendations/personalized/:userId` - User-specific recommendations

### Voice Support
- `POST /api/voice/query` - Process voice query
- `POST /api/voice/speak` - Text-to-speech conversion
- `GET /api/voice/languages` - Supported languages

### Analytics
- `GET /api/analytics/dashboard` - Dashboard analytics
- `GET /api/analytics/crops/performance` - Crop performance metrics
- `GET /api/analytics/irrigation/efficiency` - Irrigation efficiency
- `GET /api/analytics/pests/statistics` - Pest detection statistics

## 🔌 WebSocket Events

The server supports real-time communication via Socket.IO:

### Client Events
- `join-weather-alerts` - Join weather alerts room

### Server Events
- `new-weather-alert` - New weather alert broadcast
- `irrigation-started` - Irrigation system started
- `irrigation-stopped` - Irrigation system stopped
- `pest-alert` - Pest sighting alert

## 📊 Database Schema

### Tables
- `users` - User information
- `crops` - Crop data and characteristics
- `pest_detections` - AI analysis results
- `weather_alerts` - Weather notifications
- `irrigation_schedules` - Irrigation automation
- `recommendations` - User recommendations
- `analytics_data` - Metrics and measurements

## 🔒 Security Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Authorization**: Protected routes with middleware validation
- **Rate Limiting**: API endpoint protection against abuse
- **Security Headers**: Helmet.js for comprehensive security headers
- **CORS Configuration**: Configurable cross-origin resource sharing
- **Input Validation**: Joi schema validation for all inputs
- **File Upload Security**: Type and size validation for uploads
- **Error Handling**: Sanitized error responses
- **Environment Protection**: Secure environment variable handling

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 📝 API Documentation

For detailed API documentation with request/response examples, visit:
`http://localhost:3002/api/docs` (when implemented)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for smart agriculture and sustainable farming**
