const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { createServer } = require('http');
const { Server } = require('socket.io');
const morgan = require('morgan');
require('dotenv').config();

// Import database connection
const db = require('./db');

// Import middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { 
  generalLimiter, 
  securityHeaders, 
  compressionMiddleware,
  corsOptions 
} = require('./middleware/security');

// Import routes
const authRoutes = require('./routes/auth');
const irrigationRoutes = require('./routes/irrigation');
const weatherRoutes = require('./routes/weather');
const pestControlRoutes = require('./routes/pestcontrol');
const recommendRoutes = require('./routes/recommend');
const voiceRoutes = require('./routes/voice');
const analyticsRoutes = require('./routes/analytics');
const smsRoutes = require('./routes/sms');

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3002;

// Security middleware
app.use(securityHeaders);
app.use(compressionMiddleware);

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// CORS middleware
app.use(cors(corsOptions));

// Rate limiting
app.use('/api/', generalLimiter);

// Body parsing middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Static file serving for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Socket.io middleware
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/irrigation', irrigationRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/pest-control', pestControlRoutes);
app.use('/api/recommendations', recommendRoutes);
app.use('/api/voice', voiceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/sms', smsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'SmartPestControl Backend'
  });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  // Join weather alerts room
  socket.on('join-weather-alerts', () => {
    socket.join('weather-alerts');
    console.log(`Socket ${socket.id} joined weather-alerts room`);
  });
});

// 404 handler
app.use(notFound);

// Error handling middleware (must be last)
app.use(errorHandler);

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = { app, server, io };
