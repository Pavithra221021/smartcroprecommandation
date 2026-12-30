import express from 'express';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import axios from 'axios';
import { createServer } from 'http';
import { Server } from 'socket.io';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3002;
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    methods: ['GET', 'POST']
  }
});

// Middleware for parsing JSON
app.use(express.json());

// Enable CORS for frontend
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // Vite ports
  credentials: true
}));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'crop-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check file type
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Enhanced AI model for crop disease detection and recommendations
const mockCropAnalysis = (filename) => {
  // Simulate different crops with disease analysis
  const crops = [
    {
      crop: 'Rice',
      confidence: Math.floor(Math.random() * 15) + 85,
      diseaseDetected: 'Brown Spot Disease',
      diseaseConfidence: Math.floor(Math.random() * 20) + 80,
      severity: 'Moderate',
      pesticide: '45ml',
      pesticideType: 'Carbofuran + Mancozeb',
      water: '2.5L',
      applicationFrequency: 'Every 10-15 days',
      treatmentDuration: '3-4 weeks',
      instructions: 'Mix pesticide with water and spray during early morning or evening. Focus on affected leaf areas. Ensure complete coverage of plant canopy.',
      preventiveMeasures: [
        'Maintain proper field drainage',
        'Use disease-resistant varieties',
        'Avoid excessive nitrogen fertilization',
        'Remove infected plant debris'
      ],
      warnings: [
        'Wear protective gloves and mask during application',
        'Keep away from water sources and livestock',
        'Do not spray before rain',
        'Wait 21 days before harvest'
      ],
      expectedRecovery: '2-3 weeks with proper treatment'
    },
    {
      crop: 'Wheat',
      confidence: Math.floor(Math.random() * 12) + 88,
      diseaseDetected: 'Leaf Rust',
      diseaseConfidence: Math.floor(Math.random() * 15) + 85,
      severity: 'High',
      pesticide: '35ml',
      pesticideType: 'Propiconazole',
      water: '2L',
      applicationFrequency: 'Every 14 days',
      treatmentDuration: '4-6 weeks',
      instructions: 'Apply during tillering stage for best results. Ensure even coverage of leaves. Spray when rust pustules first appear.',
      preventiveMeasures: [
        'Plant resistant wheat varieties',
        'Ensure proper crop rotation',
        'Remove volunteer wheat plants',
        'Monitor weather conditions for disease outbreaks'
      ],
      warnings: [
        'Highly toxic - use extreme caution',
        'Avoid contact with skin and eyes',
        'Store in cool, dry place away from children',
        'Do not apply during flowering stage'
      ],
      expectedRecovery: '3-4 weeks with timely treatment'
    },
    {
      crop: 'Corn (Maize)',
      confidence: Math.floor(Math.random() * 10) + 90,
      diseaseDetected: 'Northern Corn Leaf Blight',
      diseaseConfidence: Math.floor(Math.random() * 18) + 82,
      severity: 'Moderate',
      pesticide: '60ml',
      pesticideType: 'Azoxystrobin + Propiconazole',
      water: '3L',
      applicationFrequency: 'Every 21 days',
      treatmentDuration: '2-3 applications',
      instructions: 'Apply as preventive treatment at V6-V8 stage. Focus on lower leaves where disease typically starts. Ensure good coverage.',
      preventiveMeasures: [
        'Use resistant hybrid varieties',
        'Practice crop rotation with non-host crops',
        'Manage crop residue properly',
        'Avoid overhead irrigation'
      ],
      warnings: [
        'May cause eye and skin irritation',
        'Avoid drift to sensitive crops',
        'Follow local water protection guidelines',
        'Pre-harvest interval: 30 days'
      ],
      expectedRecovery: '2-3 weeks with proper fungicide application'
    },
    {
      crop: 'Tomato',
      confidence: Math.floor(Math.random() * 8) + 92,
      diseaseDetected: 'Late Blight',
      diseaseConfidence: Math.floor(Math.random() * 12) + 88,
      severity: 'High',
      pesticide: '25ml',
      pesticideType: 'Copper Hydroxide + Mancozeb',
      water: '1.5L',
      applicationFrequency: 'Every 7-10 days',
      treatmentDuration: '4-6 weeks',
      instructions: 'Apply preventively before disease symptoms appear. Spray thoroughly covering both upper and lower leaf surfaces. Apply during cool, humid conditions.',
      preventiveMeasures: [
        'Improve air circulation around plants',
        'Avoid overhead watering',
        'Remove infected plant debris immediately',
        'Use drip irrigation instead of sprinklers'
      ],
      warnings: [
        'Toxic to bees - avoid spraying during flowering',
        'Wash hands thoroughly after use',
        'Do not apply within 7 days of harvest',
        'Wear protective clothing during application'
      ],
      expectedRecovery: '1-2 weeks if caught early, 3-4 weeks for severe infections'
    },
    {
      crop: 'Cotton',
      confidence: Math.floor(Math.random() * 12) + 88,
      diseaseDetected: 'Bollworm Infestation',
      diseaseConfidence: Math.floor(Math.random() * 16) + 84,
      severity: 'High',
      pesticide: '75ml',
      pesticideType: 'Cypermethrin + Chlorantraniliprole',
      water: '4L',
      applicationFrequency: 'Every 15 days',
      treatmentDuration: '3-4 applications',
      instructions: 'Apply when pest threshold is reached. Monitor for bollworm activity. Target larvae during early instars for best control.',
      preventiveMeasures: [
        'Use pheromone traps for monitoring',
        'Plant Bt cotton varieties',
        'Maintain refuge areas',
        'Remove crop residues after harvest'
      ],
      warnings: [
        'Highly toxic to fish and aquatic organisms',
        'Use protective clothing during application',
        'Avoid spraying during bee activity hours',
        'Pre-harvest interval: 21 days'
      ],
      expectedRecovery: '2-3 weeks with integrated pest management'
    },
    {
      crop: 'Soybean',
      confidence: Math.floor(Math.random() * 10) + 90,
      diseaseDetected: 'Soybean Rust',
      diseaseConfidence: Math.floor(Math.random() * 14) + 86,
      severity: 'Moderate',
      pesticide: '40ml',
      pesticideType: 'Tebuconazole + Trifloxystrobin',
      water: '2.2L',
      applicationFrequency: 'Every 14-21 days',
      treatmentDuration: '2-3 applications',
      instructions: 'Apply preventively at R1-R3 growth stages. Ensure thorough coverage of lower canopy where rust typically starts.',
      preventiveMeasures: [
        'Plant rust-resistant varieties',
        'Monitor weather conditions for spore movement',
        'Maintain proper plant spacing for air circulation',
        'Scout fields regularly during reproductive stages'
      ],
      warnings: [
        'May cause serious eye damage',
        'Avoid drift to non-target plants',
        'Use only in well-ventilated areas',
        'Pre-harvest interval: 28 days'
      ],
      expectedRecovery: '2-4 weeks depending on disease pressure'
    }
  ];

  // Select random crop or based on simple filename analysis
  let selectedCrop;
  const lowerFilename = filename.toLowerCase();
  
  if (lowerFilename.includes('rice') || lowerFilename.includes('paddy')) {
    selectedCrop = crops[0];
  } else if (lowerFilename.includes('wheat')) {
    selectedCrop = crops[1];
  } else if (lowerFilename.includes('corn') || lowerFilename.includes('maize')) {
    selectedCrop = crops[2];
  } else if (lowerFilename.includes('tomato')) {
    selectedCrop = crops[3];
  } else if (lowerFilename.includes('cotton')) {
    selectedCrop = crops[4];
  } else if (lowerFilename.includes('soy')) {
    selectedCrop = crops[5];
  } else {
    // Random selection
    selectedCrop = crops[Math.floor(Math.random() * crops.length)];
  }

  return selectedCrop;
};

// Enhanced irrigation analysis endpoint for IrrigationPanel
app.post('/analyzeIrrigation', upload.single('cropImage'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file uploaded. Please upload a valid image file (JPEG/PNG)'
      });
    }

    console.log('Processing irrigation analysis for:', req.file.filename);

    // Simulate realistic processing time
    const startTime = Date.now();
    await new Promise(resolve => setTimeout(resolve, 2500 + Math.random() * 1500));

    const crops = ['Rice', 'Wheat', 'Corn', 'Tomato', 'Potato', 'Soybean', 'Cotton', 'Sugarcane', 'Barley', 'Sorghum'];
    const soils = ['Sandy', 'Loamy', 'Clay', 'Silty', 'Peaty', 'Chalky'];
    const waterAmounts = { Sandy: 80, Loamy: 60, Clay: 100, Silty: 90, Peaty: 70, Chalky: 50 };

    // Generate top-3 predictions with realistic confidence distribution
    const shuffledCrops = [...crops].sort(() => Math.random() - 0.5);
    const topConfidence = 0.45 + Math.random() * 0.50; // 0.45 to 0.95
    const secondConfidence = Math.random() * (1 - topConfidence - 0.05);
    const thirdConfidence = Math.random() * (1 - topConfidence - secondConfidence);

    const predictions = [
      { label: shuffledCrops[0], confidence: Math.round(topConfidence * 100) / 100 },
      { label: shuffledCrops[1], confidence: Math.round(secondConfidence * 100) / 100 },
      { label: shuffledCrops[2], confidence: Math.round(thirdConfidence * 100) / 100 }
    ];

    const topPrediction = predictions[0];
    const detectedSoil = soils[Math.floor(Math.random() * soils.length)];
    const baseWater = waterAmounts[detectedSoil];
    const waterQuantity = Math.round(baseWater + (Math.random() * 20 - 10));
    const nextIrrigationDays = Math.round(2 + Math.random() * 5);
    const moistureLevel = Math.round(30 + Math.random() * 40);
    const processingTime = Date.now() - startTime;

    // Simulate fallback usage for low confidence
    const CONFIDENCE_THRESHOLD = 0.70;
    const fallbackUsed = topPrediction.confidence < CONFIDENCE_THRESHOLD && Math.random() > 0.3;

    const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const result = {
      success: true,
      imageId,
      predictions,
      topPrediction: topPrediction.label,
      topConfidence: topPrediction.confidence,
      cropName: topPrediction.label,
      soilType: detectedSoil,
      waterQuantity,
      nextIrrigationDays,
      moistureLevel,
      explanation: `Leaf morphology and growth pattern analysis indicates ${topPrediction.label} with ${Math.round(topPrediction.confidence * 100)}% confidence. ${detectedSoil} soil detected based on color and texture analysis.`,
      saliencyUrl: `https://example.com/saliency/${imageId}.png`,
      fallbackUsed,
      processingTime,
      recommendations: [
        `Apply ${waterQuantity}L of water per square meter for optimal ${topPrediction.label.toLowerCase()} growth`,
        `Detected ${detectedSoil.toLowerCase()} soil type requires specific irrigation schedule`,
        `Next irrigation recommended in ${nextIrrigationDays} days based on soil analysis`,
        `Current soil moisture level is ${moistureLevel}%`,
        fallbackUsed ? 'External vision API was used to enhance prediction accuracy' : 'Local model provided high-confidence prediction'
      ],
      timestamp: new Date().toISOString(),
      imageProcessed: req.file.filename
    };

    console.log('Irrigation analysis complete:', result.cropName);
    res.json(result);

    // Clean up uploaded file after 5 minutes
    setTimeout(() => {
      fs.unlink(req.file.path, (err) => {
        if (err) console.log('Error deleting file:', err);
        else console.log('Cleaned up file:', req.file.filename);
      });
    }, 5 * 60 * 1000);

  } catch (error) {
    console.error('Irrigation analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze image. Please try again.'
    });
  }
});

// Feedback endpoint for model improvement
app.post('/submitFeedback', (req, res) => {
  try {
    const { imageId, originalPrediction, correctedLabel, confidence } = req.body;
    
    if (!imageId || !originalPrediction || !correctedLabel) {
      return res.status(400).json({
        success: false,
        message: 'Missing required feedback data'
      });
    }

    // Log feedback for model improvement (in production, save to database)
    console.log('Feedback received:', {
      imageId,
      originalPrediction,
      correctedLabel,
      confidence,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Thank you! Your feedback helps improve our AI model.'
    });
    
  } catch (error) {
    console.error('Feedback submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback'
    });
  }
});

// Get irrigation recommendations based on crop and soil
app.post('/getIrrigationRecommendations', (req, res) => {
  try {
    const { cropName, soilType, fieldSize, currentStage } = req.body;
    
    if (!cropName || !soilType) {
      return res.status(400).json({
        success: false,
        message: 'Crop name and soil type are required'
      });
    }

    // Enhanced irrigation recommendations based on crop and soil
    const irrigationData = {
      'Rice': {
        'Clay': { water: 100, frequency: 'Daily', duration: '2-3 hours' },
        'Loamy': { water: 85, frequency: 'Every 2 days', duration: '1.5-2 hours' },
        'Sandy': { water: 120, frequency: 'Daily', duration: '3-4 hours' }
      },
      'Wheat': {
        'Loamy': { water: 60, frequency: 'Every 3-4 days', duration: '1-2 hours' },
        'Clay': { water: 70, frequency: 'Every 4-5 days', duration: '1.5-2 hours' },
        'Sandy': { water: 80, frequency: 'Every 2-3 days', duration: '2-3 hours' }
      },
      'Corn': {
        'Loamy': { water: 75, frequency: 'Every 2-3 days', duration: '2-3 hours' },
        'Sandy': { water: 90, frequency: 'Every 2 days', duration: '3-4 hours' },
        'Clay': { water: 65, frequency: 'Every 3-4 days', duration: '2-3 hours' }
      },
      'Tomato': {
        'Loamy': { water: 50, frequency: 'Daily', duration: '1-1.5 hours' },
        'Sandy': { water: 65, frequency: 'Daily', duration: '1.5-2 hours' },
        'Clay': { water: 45, frequency: 'Every 2 days', duration: '1-2 hours' }
      }
    };

    const defaultData = { water: 70, frequency: 'Every 2-3 days', duration: '2-3 hours' };
    const recommendation = irrigationData[cropName]?.[soilType] || defaultData;

    const result = {
      success: true,
      cropName,
      soilType,
      waterQuantity: recommendation.water,
      frequency: recommendation.frequency,
      duration: recommendation.duration,
      nextIrrigationDays: Math.round(2 + Math.random() * 3),
      moistureLevel: Math.round(30 + Math.random() * 40),
      recommendations: [
        `Apply ${recommendation.water}L of water per square meter`,
        `Irrigation frequency: ${recommendation.frequency}`,
        `Duration: ${recommendation.duration} per session`,
        `Monitor soil moisture levels regularly`,
        `Adjust based on weather conditions`
      ],
      timestamp: new Date().toISOString()
    };

    res.json(result);
    
  } catch (error) {
    console.error('Irrigation recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get irrigation recommendations'
    });
  }
});

// Analyze crop endpoint (keeping original for backward compatibility)
app.post('/analyzeCrop', upload.single('cropImage'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No image file uploaded',
        message: 'Please upload a valid image file (JPEG/PNG)'
      });
    }

    console.log('Processing image:', req.file.filename);

    // Simulate processing time (1-3 seconds)
    const processingTime = Math.random() * 2000 + 1000;

    setTimeout(() => {
      try {
        // Get mock analysis results
        const analysis = mockCropAnalysis(req.file.filename);

        // Add some randomization to make it more realistic
        const variations = {
          pesticide: Math.random() > 0.7 ? `${parseInt(analysis.pesticide) + Math.floor(Math.random() * 10 - 5)}ml` : analysis.pesticide,
          water: Math.random() > 0.7 ? `${parseFloat(analysis.water) + (Math.random() * 0.5 - 0.25).toFixed(1)}L` : analysis.water
        };

        const result = {
          ...analysis,
          ...variations,
          timestamp: new Date().toISOString(),
          imageProcessed: req.file.filename
        };

        console.log('Analysis complete:', result.crop);
        res.json(result);

        // Clean up uploaded file after 5 minutes
        setTimeout(() => {
          fs.unlink(req.file.path, (err) => {
            if (err) console.log('Error deleting file:', err);
            else console.log('Cleaned up file:', req.file.filename);
          });
        }, 5 * 60 * 1000);

      } catch (error) {
        console.error('Analysis error:', error);
        res.status(500).json({
          error: 'Analysis failed',
          message: 'Failed to analyze the crop image'
        });
      }
    }, processingTime);

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      error: 'Upload failed',
      message: error.message || 'Failed to process the uploaded image'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Pest Control API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large',
        message: 'Image size should be less than 5MB'
      });
    }
  }
  
  console.error('Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: 'Something went wrong on the server'
  });
});

// Mock crop recommendation data
const cropRecommendations = {
  clay: {
    crop: 'Rice',
    suitability: 95,
    reasoning: 'Clay soil retains water well, making it ideal for rice cultivation. The high water retention capacity supports paddy farming.',
    expectedYield: '4-6 tons per hectare',
    season: 'Kharif (June-November)',
    waterRequirement: 'High (1200-1500mm)',
    fertilizer: 'NPK 120:60:40 kg/ha',
    marketPrice: '₹2,200-2,500 per quintal'
  },
  sandy: {
    crop: 'Groundnut',
    suitability: 88,
    reasoning: 'Sandy soil provides good drainage and aeration, perfect for groundnut cultivation. Easy harvesting due to loose soil structure.',
    expectedYield: '2-3 tons per hectare',
    season: 'Kharif & Rabi',
    waterRequirement: 'Moderate (500-750mm)',
    fertilizer: 'NPK 20:40:20 kg/ha + Gypsum',
    marketPrice: '₹5,500-6,200 per quintal'
  },
  loamy: {
    crop: 'Wheat',
    suitability: 92,
    reasoning: 'Loamy soil offers perfect balance of drainage and water retention. Rich in nutrients and ideal for wheat root development.',
    expectedYield: '4-5 tons per hectare',
    season: 'Rabi (November-April)',
    waterRequirement: 'Moderate (450-650mm)',
    fertilizer: 'NPK 120:60:40 kg/ha',
    marketPrice: '₹2,100-2,300 per quintal'
  },
  silt: {
    crop: 'Soybean',
    suitability: 85,
    reasoning: 'Silt soil has good water holding capacity and is fertile. Suitable for soybean which requires well-drained, fertile soil.',
    expectedYield: '2.5-3.5 tons per hectare',
    season: 'Kharif (June-October)',
    waterRequirement: 'Moderate (450-700mm)',
    fertilizer: 'NPK 30:60:40 kg/ha + Rhizobium',
    marketPrice: '₹4,200-4,800 per quintal'
  },
  peaty: {
    crop: 'Sugarcane',
    suitability: 78,
    reasoning: 'Peaty soil is rich in organic matter but may need drainage improvement. Good for sugarcane with proper water management.',
    expectedYield: '80-100 tons per hectare',
    season: 'Year-round planting',
    waterRequirement: 'High (1500-2500mm)',
    fertilizer: 'NPK 280:92:140 kg/ha',
    marketPrice: '₹300-350 per quintal'
  },
  chalky: {
    crop: 'Barley',
    suitability: 75,
    reasoning: 'Chalky soil drains well but may lack nutrients. Barley is drought-tolerant and can adapt to alkaline conditions.',
    expectedYield: '3-4 tons per hectare',
    season: 'Rabi (November-April)',
    waterRequirement: 'Low-Moderate (300-400mm)',
    fertilizer: 'NPK 60:30:30 kg/ha + Micronutrients',
    marketPrice: '₹1,800-2,000 per quintal'
  }
};

// Crop recommendation endpoint
app.post('/recommendCrop', (req, res) => {
  try {
    const { soilType, location } = req.body;
    
    if (!soilType) {
      return res.status(400).json({
        error: 'Soil type is required',
        message: 'Please provide a valid soil type'
      });
    }

    const recommendation = cropRecommendations[soilType];
    
    if (!recommendation) {
      return res.status(404).json({
        error: 'Soil type not found',
        message: 'No recommendations available for this soil type'
      });
    }

    // Add location-specific adjustments if provided
    let adjustedRecommendation = { ...recommendation };
    if (location && location.toLowerCase().includes('coastal')) {
      adjustedRecommendation.waterRequirement += ' (Coastal - monitor salinity)';
    }

    console.log(`Crop recommendation for ${soilType} soil:`, adjustedRecommendation.crop);
    res.json(adjustedRecommendation);
    
  } catch (error) {
    console.error('Crop recommendation error:', error);
    res.status(500).json({
      error: 'Recommendation failed',
      message: 'Failed to generate crop recommendation'
    });
  }
});

// Weather alerts endpoint
app.get('/weatherAlerts', async (req, res) => {
  try {
    const { lat = 16.3067, lon = 80.4365 } = req.query; // Default to Vijayawada
    
    // Mock weather data (replace with actual OpenWeather API call)
    const mockAlerts = [
      {
        id: 'alert_' + Date.now(),
        type: 'heavy_rain',
        severity: 'high',
        message: 'Heavy rainfall expected in the next 24 hours. Protect crops and ensure proper drainage.',
        timestamp: new Date().toISOString(),
        location: 'Vijayawada, Andhra Pradesh'
      }
    ];
    
    // Simulate random weather conditions
    const shouldAlert = Math.random() > 0.7; // 30% chance of alert
    
    if (shouldAlert) {
      // Emit real-time alert via WebSocket
      io.emit('weatherAlert', mockAlerts[0]);
      res.json({ alerts: mockAlerts });
    } else {
      res.json({ alerts: [] });
    }
    
  } catch (error) {
    console.error('Weather alerts error:', error);
    res.status(500).json({
      error: 'Weather fetch failed',
      message: 'Failed to fetch weather alerts'
    });
  }
});

// Voice query processing endpoint
app.post('/processVoiceQuery', (req, res) => {
  try {
    const { query, language = 'en' } = req.body;
    
    if (!query) {
      return res.status(400).json({
        error: 'Query is required',
        message: 'Please provide a voice query'
      });
    }

    // Mock AI processing - replace with actual AI service
    const responses = {
      en: {
        'rice': 'For rice cultivation, use 45ml of Carbofuran pesticide mixed with 2.5L water. Apply every 10-15 days during growing season.',
        'wheat': 'Wheat requires 35ml Propiconazole with 2L water. Apply when rust pustules first appear, repeat every 14 days.',
        'pesticide': 'Always wear protective gear when applying pesticides. Follow label instructions and maintain pre-harvest intervals.',
        'disease': 'Common crop diseases include blight, rust, and spot diseases. Early detection and proper treatment are crucial.',
        'default': 'I can help you with crop diseases, pesticide recommendations, and farming advice. Please ask specific questions about your crops.'
      },
      hi: {
        'rice': 'धान की खेती के लिए 45ml कार्बोफ्यूरान कीटनाशक को 2.5L पानी में मिलाएं। बढ़ते मौसम में हर 10-15 दिन में छिड़काव करें।',
        'wheat': 'गेहूं के लिए 35ml प्रोपिकोनाज़ोल को 2L पानी में मिलाएं। जब रस्ट के धब्बे दिखें तो छिड़काव करें, हर 14 दिन में दोहराएं।',
        'pesticide': 'कीटनाशक छिड़काव करते समय हमेशा सुरक्षा उपकरण पहनें। लेबल के निर्देशों का पालन करें।',
        'disease': 'आम फसल रोगों में ब्लाइट, रस्ट और स्पॉट रोग शामिल हैं। जल्दी पहचान और उचित इलाज महत्वपूर्ण है।',
        'default': 'मैं फसल रोगों, कीटनाशक सिफारिशों और खेती की सलाह में आपकी मदद कर सकता हूं।'
      },
      te: {
        'rice': 'వరి సాగుకు 45ml కార్బోఫ్యూరాన్ కీటనాశకాన్ని 2.5L నీటిలో కలపండి. పెరుగుతున్న కాలంలో ప్రతి 10-15 దినాలకు చిలకరించండి.',
        'wheat': 'గోధుమకు 35ml ప్రొపికోనజోల్‌ను 2L నీటిలో కలపండి. రస్ట్ మచ్చలు కనిపించినప్పుడు చిలకరించండి.',
        'pesticide': 'కీటనాశకాలు వాడేటప్పుడు ఎల్లప్పుడూ రక్షణ పరికరాలు ధరించండి. లేబుల్ సూచనలను అనుసరించండి.',
        'disease': 'సాధారణ పంట వ్యాధులలో బ్లైట్, రస్ట్ మరియు స్పాట్ వ్యాధులు ఉన్నాయి. త్వరగా గుర్తించడం మరియు సరైన చికిత్స కీలకం.',
        'default': 'నేను పంట వ్యాధులు, కీటనాశక సిఫార్సులు మరియు వ్యవసాయ సలహాలతో మీకు సహాయం చేయగలను.'
      }
    };

    const langResponses = responses[language] || responses.en;
    let response = langResponses.default;

    // Simple keyword matching
    const queryLower = query.toLowerCase();
    for (const [keyword, answer] of Object.entries(langResponses)) {
      if (queryLower.includes(keyword)) {
        response = answer;
        break;
      }
    }

    // Simulate processing time
    setTimeout(() => {
      res.json({
        query,
        response,
        language,
        confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
        timestamp: new Date().toISOString()
      });
    }, 1000);
    
  } catch (error) {
    console.error('Voice query processing error:', error);
    res.status(500).json({
      error: 'Processing failed',
      message: 'Failed to process voice query'
    });
  }
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  // Join location-based room for weather alerts
  socket.on('joinLocation', (location) => {
    socket.join(location);
    console.log(`Client ${socket.id} joined location: ${location}`);
  });
});

// Periodic weather check (every 5 minutes)
setInterval(async () => {
  try {
    // Simulate weather monitoring
    const shouldAlert = Math.random() > 0.95; // 5% chance every 5 minutes
    
    if (shouldAlert) {
      const alert = {
        id: 'alert_' + Date.now(),
        type: 'heavy_rain',
        severity: 'medium',
        message: 'Weather conditions changing. Monitor your crops closely.',
        timestamp: new Date().toISOString(),
        location: 'General Area'
      };
      
      io.emit('weatherAlert', alert);
      console.log('Weather alert broadcasted:', alert.message);
    }
  } catch (error) {
    console.error('Weather monitoring error:', error);
  }
}, 5 * 60 * 1000);

// Start server with WebSocket support
httpServer.listen(PORT, () => {
  console.log(`🚀 SmartPestControl API server running on http://localhost:${PORT}`);
  console.log(`📁 Upload directory: ${uploadsDir}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/health`);
  console.log(`🌐 WebSocket server ready for real-time alerts`);
});

export default app;
