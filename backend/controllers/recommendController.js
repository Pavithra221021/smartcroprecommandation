const db = require('../db');

const recommendController = {
  // Get crop recommendations based on soil type
  getCropRecommendations: async (req, res) => {
    try {
      const { soilType, location, season, farmSize } = req.body;
      
      // Mock crop recommendations based on soil type
      const cropRecommendations = {
        'clay': [
          { crop: 'Rice', suitability: 95, reason: 'Clay soil retains water well, perfect for rice cultivation' },
          { crop: 'Wheat', suitability: 85, reason: 'Good water retention supports wheat growth' },
          { crop: 'Sugarcane', suitability: 90, reason: 'High water content ideal for sugarcane' }
        ],
        'sandy': [
          { crop: 'Groundnut', suitability: 92, reason: 'Sandy soil provides good drainage for groundnuts' },
          { crop: 'Watermelon', suitability: 88, reason: 'Well-draining soil prevents root rot' },
          { crop: 'Carrot', suitability: 85, reason: 'Loose soil allows proper root development' }
        ],
        'loamy': [
          { crop: 'Tomato', suitability: 95, reason: 'Balanced soil perfect for tomato cultivation' },
          { crop: 'Corn', suitability: 90, reason: 'Rich nutrients support corn growth' },
          { crop: 'Potato', suitability: 88, reason: 'Good drainage and nutrition for tubers' }
        ],
        'black': [
          { crop: 'Cotton', suitability: 95, reason: 'Black soil is ideal for cotton cultivation' },
          { crop: 'Soybean', suitability: 90, reason: 'Rich in nutrients required for soybeans' },
          { crop: 'Sunflower', suitability: 85, reason: 'Good water retention supports sunflower growth' }
        ]
      };

      const recommendations = cropRecommendations[soilType.toLowerCase()] || [
        { crop: 'Mixed Vegetables', suitability: 75, reason: 'Suitable for general cultivation' }
      ];

      res.json({ 
        success: true, 
        data: {
          soilType,
          location,
          season,
          recommendations,
          additionalTips: [
            'Consider crop rotation for better soil health',
            'Test soil pH before planting',
            'Use organic fertilizers when possible'
          ]
        }
      });
    } catch (error) {
      console.error('Error getting crop recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to get crop recommendations' });
    }
  },

  // Get fertilizer recommendations
  getFertilizerRecommendations: async (req, res) => {
    try {
      const { cropType, soilType, growthStage } = req.body;
      
      // Mock fertilizer recommendations
      const fertilizerRecommendations = [
        {
          name: 'NPK 10-26-26',
          type: 'Chemical',
          application: 'Base application',
          quantity: '200 kg/hectare',
          timing: 'At planting',
          cost: '₹2,500/bag'
        },
        {
          name: 'Urea',
          type: 'Chemical',
          application: 'Top dressing',
          quantity: '100 kg/hectare',
          timing: '30 days after planting',
          cost: '₹300/bag'
        },
        {
          name: 'Vermicompost',
          type: 'Organic',
          application: 'Soil amendment',
          quantity: '2 tons/hectare',
          timing: '15 days before planting',
          cost: '₹8/kg'
        }
      ];

      res.json({ success: true, data: fertilizerRecommendations });
    } catch (error) {
      console.error('Error getting fertilizer recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to get fertilizer recommendations' });
    }
  },

  // Get irrigation recommendations
  getIrrigationRecommendations: async (req, res) => {
    try {
      const { cropType, soilType, weather, farmSize } = req.body;
      
      // Mock irrigation recommendations
      const irrigationRecommendations = {
        method: 'Drip Irrigation',
        frequency: 'Every 2-3 days',
        duration: '2-3 hours',
        waterAmount: '25-30 liters per plant',
        schedule: [
          { time: '06:00 AM', duration: '90 minutes', reason: 'Cool temperature, less evaporation' },
          { time: '06:00 PM', duration: '90 minutes', reason: 'Evening watering for overnight absorption' }
        ],
        tips: [
          'Monitor soil moisture before watering',
          'Adjust frequency based on rainfall',
          'Use mulching to retain moisture'
        ]
      };

      res.json({ success: true, data: irrigationRecommendations });
    } catch (error) {
      console.error('Error getting irrigation recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to get irrigation recommendations' });
    }
  },

  // Get seasonal recommendations
  getSeasonalRecommendations: async (req, res) => {
    try {
      const { location } = req.query;
      const currentMonth = new Date().getMonth() + 1;
      
      // Mock seasonal recommendations based on current month
      const seasonalRecommendations = {
        season: currentMonth <= 3 ? 'Winter' : currentMonth <= 6 ? 'Summer' : currentMonth <= 9 ? 'Monsoon' : 'Post-Monsoon',
        recommendations: [
          {
            category: 'Planting',
            items: ['Plant winter vegetables', 'Prepare seedbeds for summer crops', 'Start nursery for monsoon crops']
          },
          {
            category: 'Care',
            items: ['Protect from frost', 'Increase watering frequency', 'Apply organic mulch']
          },
          {
            category: 'Harvesting',
            items: ['Harvest mature crops', 'Store properly to prevent spoilage', 'Plan for next season']
          }
        ],
        weatherConsiderations: [
          'Monitor temperature fluctuations',
          'Prepare for seasonal pests',
          'Adjust irrigation based on rainfall'
        ]
      };

      res.json({ success: true, data: seasonalRecommendations });
    } catch (error) {
      console.error('Error getting seasonal recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to get seasonal recommendations' });
    }
  },

  // Get personalized recommendations for user
  getPersonalizedRecommendations: async (req, res) => {
    try {
      const { userId } = req.params;
      
      const result = await db.query(
        'SELECT * FROM recommendations WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10',
        [userId]
      );

      // If no personalized recommendations exist, create some mock ones
      if (result.rows.length === 0) {
        const mockRecommendations = [
          {
            id: 1,
            recommendation_type: 'irrigation',
            title: 'Optimize Watering Schedule',
            description: 'Based on your recent crop data, consider watering in early morning hours',
            priority: 'medium',
            is_read: false,
            created_at: new Date()
          },
          {
            id: 2,
            recommendation_type: 'fertilizer',
            title: 'Apply Organic Fertilizer',
            description: 'Your soil analysis suggests adding compost for better nutrition',
            priority: 'high',
            is_read: false,
            created_at: new Date()
          }
        ];
        
        return res.json({ success: true, data: mockRecommendations });
      }

      res.json({ success: true, data: result.rows });
    } catch (error) {
      console.error('Error getting personalized recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to get personalized recommendations' });
    }
  },

  // Mark recommendation as read
  markAsRead: async (req, res) => {
    try {
      const { id } = req.params;
      
      const result = await db.query(
        'UPDATE recommendations SET is_read = true WHERE id = $1 RETURNING *',
        [id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Recommendation not found' });
      }

      res.json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error marking recommendation as read:', error);
      res.status(500).json({ success: false, error: 'Failed to mark recommendation as read' });
    }
  },

  // Get recommendation history
  getRecommendationHistory: async (req, res) => {
    try {
      const { userId } = req.params;
      const { limit = 20, offset = 0 } = req.query;
      
      const result = await db.query(
        'SELECT * FROM recommendations WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
        [userId, limit, offset]
      );

      res.json({ success: true, data: result.rows });
    } catch (error) {
      console.error('Error getting recommendation history:', error);
      res.status(500).json({ success: false, error: 'Failed to get recommendation history' });
    }
  },

  // Rate recommendation
  rateRecommendation: async (req, res) => {
    try {
      const { id } = req.params;
      const { rating, feedback } = req.body;
      
      // In a real implementation, you would store ratings in a separate table
      res.json({ 
        success: true, 
        message: 'Thank you for your feedback!',
        data: { id, rating, feedback, timestamp: new Date() }
      });
    } catch (error) {
      console.error('Error rating recommendation:', error);
      res.status(500).json({ success: false, error: 'Failed to rate recommendation' });
    }
  }
};

module.exports = recommendController;
