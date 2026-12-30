const db = require('../db');
const path = require('path');
const fs = require('fs');

const pestController = {
  // Analyze crop image for pest/disease detection
  analyzeCrop: async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, error: 'No image file provided' });
      }

      const { cropName, userId } = req.body;
      const imagePath = req.file.path;

      // Mock AI analysis results
      const mockAnalysis = {
        diseaseDetected: ['Leaf Blight', 'Powdery Mildew', 'Healthy'][Math.floor(Math.random() * 3)],
        confidenceScore: (85 + Math.random() * 10).toFixed(2),
        severity: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        affectedArea: (Math.random() * 30 + 5).toFixed(1) + '%'
      };

      // Generate treatment recommendations
      const recommendations = mockAnalysis.diseaseDetected === 'Healthy' 
        ? 'Your crop appears healthy! Continue with regular care and monitoring.'
        : `Treatment for ${mockAnalysis.diseaseDetected}:\n1. Apply organic fungicide\n2. Improve air circulation\n3. Reduce watering frequency\n4. Remove affected leaves`;

      // Save detection to database
      const result = await db.query(
        `INSERT INTO pest_detections (user_id, crop_name, disease_detected, confidence_score, image_path, recommendations)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [userId, cropName, mockAnalysis.diseaseDetected, mockAnalysis.confidenceScore, imagePath, recommendations]
      );

      const response = {
        id: result.rows[0].id,
        cropName,
        analysis: mockAnalysis,
        recommendations,
        imagePath: `/uploads/${path.basename(imagePath)}`,
        timestamp: result.rows[0].created_at
      };

      res.json({ success: true, data: response });
    } catch (error) {
      console.error('Error analyzing crop:', error);
      res.status(500).json({ success: false, error: 'Failed to analyze crop image' });
    }
  },

  // Get pest detection history
  getDetectionHistory: async (req, res) => {
    try {
      const { userId, limit = 10 } = req.query;
      let query = 'SELECT * FROM pest_detections';
      let params = [];

      if (userId) {
        query += ' WHERE user_id = $1';
        params = [userId];
      }

      query += ' ORDER BY created_at DESC LIMIT $' + (params.length + 1);
      params.push(limit);

      const result = await db.query(query, params);
      res.json({ success: true, data: result.rows });
    } catch (error) {
      console.error('Error fetching detection history:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch detection history' });
    }
  },

  // Get pest detection by ID
  getDetectionById: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await db.query('SELECT * FROM pest_detections WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Detection not found' });
      }

      res.json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error fetching detection:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch detection' });
    }
  },

  // Get treatment recommendations
  getTreatmentRecommendations: async (req, res) => {
    try {
      const { diseaseId } = req.params;
      
      // Mock treatment recommendations
      const treatments = {
        'leaf-blight': {
          disease: 'Leaf Blight',
          treatments: [
            {
              method: 'Organic Treatment',
              steps: ['Apply neem oil spray', 'Remove affected leaves', 'Improve drainage'],
              duration: '2-3 weeks',
              cost: 'Low'
            },
            {
              method: 'Chemical Treatment',
              steps: ['Apply copper-based fungicide', 'Spray every 7-10 days', 'Monitor progress'],
              duration: '3-4 weeks',
              cost: 'Medium'
            }
          ]
        },
        'powdery-mildew': {
          disease: 'Powdery Mildew',
          treatments: [
            {
              method: 'Natural Treatment',
              steps: ['Baking soda spray (1 tsp per quart water)', 'Increase air circulation', 'Reduce humidity'],
              duration: '2-3 weeks',
              cost: 'Very Low'
            }
          ]
        }
      };

      const treatment = treatments[diseaseId] || {
        disease: 'Unknown Disease',
        treatments: [{ method: 'General Care', steps: ['Consult agricultural expert'], duration: 'Variable', cost: 'Variable' }]
      };

      res.json({ success: true, data: treatment });
    } catch (error) {
      console.error('Error fetching treatment recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch treatment recommendations' });
    }
  },

  // Get pest information
  getPestInfo: async (req, res) => {
    try {
      const { pestId } = req.params;
      
      // Mock pest information
      const pestInfo = {
        name: 'Common Agricultural Pest',
        scientificName: 'Pesticus agriculturus',
        description: 'A common pest that affects various crops',
        symptoms: ['Leaf damage', 'Stunted growth', 'Discoloration'],
        lifecycle: '30-45 days',
        favorableConditions: ['High humidity', 'Warm temperatures'],
        preventionMethods: ['Crop rotation', 'Natural predators', 'Regular monitoring']
      };

      res.json({ success: true, data: pestInfo });
    } catch (error) {
      console.error('Error fetching pest info:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch pest information' });
    }
  },

  // Get disease information
  getDiseaseInfo: async (req, res) => {
    try {
      const { diseaseId } = req.params;
      
      // Mock disease information
      const diseaseInfo = {
        name: 'Plant Disease',
        type: 'Fungal',
        description: 'A common plant disease affecting crop health',
        symptoms: ['Leaf spots', 'Wilting', 'Discoloration'],
        causes: ['High humidity', 'Poor air circulation', 'Contaminated tools'],
        prevention: ['Proper spacing', 'Good drainage', 'Clean tools'],
        treatment: ['Remove affected parts', 'Apply fungicide', 'Improve conditions']
      };

      res.json({ success: true, data: diseaseInfo });
    } catch (error) {
      console.error('Error fetching disease info:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch disease information' });
    }
  },

  // Report pest sighting
  reportPestSighting: async (req, res) => {
    try {
      const { userId, location, pestType, severity, description } = req.body;
      
      // In a real implementation, you would save this to a pest_reports table
      const report = {
        id: Date.now(),
        userId,
        location,
        pestType,
        severity,
        description,
        status: 'reported',
        timestamp: new Date().toISOString()
      };

      // Emit real-time alert to other farmers in the area
      req.io.emit('pest-alert', { location, pestType, severity });

      res.status(201).json({ success: true, data: report });
    } catch (error) {
      console.error('Error reporting pest sighting:', error);
      res.status(500).json({ success: false, error: 'Failed to report pest sighting' });
    }
  },

  // Get pest alerts for location
  getPestAlerts: async (req, res) => {
    try {
      const { location } = req.params;
      
      // Mock pest alerts for the location
      const alerts = [
        {
          id: 1,
          pestType: 'Aphids',
          severity: 'Medium',
          location,
          description: 'Increased aphid activity reported in the area',
          reportedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'active'
        },
        {
          id: 2,
          pestType: 'Caterpillars',
          severity: 'Low',
          location,
          description: 'Minor caterpillar presence observed',
          reportedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'monitoring'
        }
      ];

      res.json({ success: true, data: alerts });
    } catch (error) {
      console.error('Error fetching pest alerts:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch pest alerts' });
    }
  }
};

module.exports = pestController;
