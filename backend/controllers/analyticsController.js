const db = require('../db');

const analyticsController = {
  // Get dashboard analytics
  getDashboardAnalytics: async (req, res) => {
    try {
      const { userId, timeRange = '30d' } = req.query;
      
      // Mock dashboard analytics
      const analytics = {
        overview: {
          totalCrops: 12,
          activeSensors: 8,
          alertsToday: 3,
          waterUsage: 2450, // liters
          lastUpdated: new Date().toISOString()
        },
        cropHealth: {
          healthy: 75,
          needsAttention: 20,
          critical: 5
        },
        weatherSummary: {
          temperature: 28.5,
          humidity: 65,
          rainfall: 12.5,
          windSpeed: 8.2
        },
        recentActivities: [
          { type: 'irrigation', message: 'Irrigation completed for Tomato Field A', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
          { type: 'alert', message: 'High humidity detected in Greenhouse 2', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) },
          { type: 'harvest', message: 'Harvest scheduled for Wheat Field B', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) }
        ]
      };

      res.json({ success: true, data: analytics });
    } catch (error) {
      console.error('Error getting dashboard analytics:', error);
      res.status(500).json({ success: false, error: 'Failed to get dashboard analytics' });
    }
  },

  // Get crop performance metrics
  getCropPerformance: async (req, res) => {
    try {
      const { cropType, timeRange = '30d' } = req.query;
      
      // Mock crop performance data
      const performance = {
        cropType: cropType || 'All Crops',
        timeRange,
        metrics: {
          yield: {
            current: 85.2,
            previous: 78.9,
            change: 8.0,
            unit: 'kg/hectare'
          },
          quality: {
            current: 92.5,
            previous: 89.1,
            change: 3.8,
            unit: 'percentage'
          },
          efficiency: {
            current: 78.3,
            previous: 75.6,
            change: 3.6,
            unit: 'percentage'
          }
        },
        trends: [
          { date: '2024-01-01', yield: 75, quality: 85, efficiency: 70 },
          { date: '2024-01-15', yield: 78, quality: 87, efficiency: 72 },
          { date: '2024-02-01', yield: 82, quality: 90, efficiency: 75 },
          { date: '2024-02-15', yield: 85, quality: 92, efficiency: 78 }
        ]
      };

      res.json({ success: true, data: performance });
    } catch (error) {
      console.error('Error getting crop performance:', error);
      res.status(500).json({ success: false, error: 'Failed to get crop performance metrics' });
    }
  },

  // Get irrigation efficiency metrics
  getIrrigationEfficiency: async (req, res) => {
    try {
      const { timeRange = '30d' } = req.query;
      
      // Mock irrigation efficiency data
      const efficiency = {
        timeRange,
        summary: {
          totalWaterUsed: 15420, // liters
          averageEfficiency: 82.5, // percentage
          waterSaved: 2340, // liters
          costSavings: 1250 // currency units
        },
        byField: [
          { field: 'Tomato Field A', efficiency: 88.2, waterUsed: 3200, savings: 450 },
          { field: 'Wheat Field B', efficiency: 79.5, waterUsed: 4800, savings: 320 },
          { field: 'Corn Field C', efficiency: 85.1, waterUsed: 3900, savings: 380 },
          { field: 'Greenhouse 1', efficiency: 91.3, waterUsed: 2100, savings: 520 },
          { field: 'Greenhouse 2', efficiency: 76.8, waterUsed: 1420, savings: 180 }
        ],
        recommendations: [
          'Optimize watering schedule for Wheat Field B',
          'Consider drip irrigation for better efficiency',
          'Monitor soil moisture more frequently'
        ]
      };

      res.json({ success: true, data: efficiency });
    } catch (error) {
      console.error('Error getting irrigation efficiency:', error);
      res.status(500).json({ success: false, error: 'Failed to get irrigation efficiency metrics' });
    }
  },

  // Get pest detection statistics
  getPestStatistics: async (req, res) => {
    try {
      const { timeRange = '30d' } = req.query;
      
      // Mock pest detection statistics
      const statistics = {
        timeRange,
        summary: {
          totalDetections: 47,
          accurateDetections: 42,
          falsePositives: 5,
          accuracy: 89.4
        },
        byPestType: [
          { pest: 'Aphids', detections: 15, severity: 'Medium', trend: 'increasing' },
          { pest: 'Leaf Blight', detections: 12, severity: 'High', trend: 'stable' },
          { pest: 'Caterpillars', detections: 8, severity: 'Low', trend: 'decreasing' },
          { pest: 'Powdery Mildew', detections: 7, severity: 'Medium', trend: 'stable' },
          { pest: 'Spider Mites', detections: 5, severity: 'Low', trend: 'decreasing' }
        ],
        treatmentSuccess: {
          treated: 38,
          successful: 34,
          ongoing: 4,
          successRate: 89.5
        },
        monthlyTrend: [
          { month: 'Jan', detections: 32, treatments: 28, success: 25 },
          { month: 'Feb', detections: 41, treatments: 36, success: 32 },
          { month: 'Mar', detections: 47, treatments: 38, success: 34 }
        ]
      };

      res.json({ success: true, data: statistics });
    } catch (error) {
      console.error('Error getting pest statistics:', error);
      res.status(500).json({ success: false, error: 'Failed to get pest detection statistics' });
    }
  },

  // Get weather impact analysis
  getWeatherImpact: async (req, res) => {
    try {
      const { timeRange = '30d' } = req.query;
      
      // Mock weather impact analysis
      const impact = {
        timeRange,
        summary: {
          favorableDays: 22,
          adverseDays: 8,
          optimalConditions: 73.3,
          majorWeatherEvents: 3
        },
        impacts: [
          {
            factor: 'Temperature',
            impact: 'Positive',
            description: 'Optimal temperature range for crop growth',
            effect: '+12% yield improvement'
          },
          {
            factor: 'Rainfall',
            impact: 'Neutral',
            description: 'Adequate rainfall with good distribution',
            effect: 'Normal irrigation requirements'
          },
          {
            factor: 'Humidity',
            impact: 'Negative',
            description: 'High humidity increased disease risk',
            effect: '+15% pest/disease incidents'
          },
          {
            factor: 'Wind',
            impact: 'Positive',
            description: 'Good air circulation reduced fungal issues',
            effect: '-8% disease occurrence'
          }
        ],
        recommendations: [
          'Monitor humidity levels closely during monsoon',
          'Prepare drainage systems for heavy rainfall',
          'Use weather forecasts for irrigation planning'
        ]
      };

      res.json({ success: true, data: impact });
    } catch (error) {
      console.error('Error getting weather impact:', error);
      res.status(500).json({ success: false, error: 'Failed to get weather impact analysis' });
    }
  },

  // Get user activity metrics
  getUserActivity: async (req, res) => {
    try {
      const { timeRange = '30d' } = req.query;
      
      // Mock user activity metrics
      const activity = {
        timeRange,
        summary: {
          totalUsers: 1247,
          activeUsers: 892,
          newUsers: 156,
          retentionRate: 71.5
        },
        engagement: {
          dailyActiveUsers: 324,
          weeklyActiveUsers: 678,
          monthlyActiveUsers: 892,
          averageSessionDuration: 18.5 // minutes
        },
        features: [
          { feature: 'Pest Detection', usage: 78.2, satisfaction: 4.3 },
          { feature: 'Weather Alerts', usage: 85.6, satisfaction: 4.1 },
          { feature: 'Crop Advisory', usage: 67.9, satisfaction: 4.2 },
          { feature: 'Irrigation Control', usage: 52.3, satisfaction: 4.0 },
          { feature: 'Voice Support', usage: 34.7, satisfaction: 3.8 }
        ],
        demographics: {
          byRegion: [
            { region: 'North India', users: 387, percentage: 31.0 },
            { region: 'South India', users: 298, percentage: 23.9 },
            { region: 'West India', users: 276, percentage: 22.1 },
            { region: 'East India', users: 286, percentage: 22.9 }
          ],
          byFarmSize: [
            { size: 'Small (< 2 acres)', users: 623, percentage: 49.9 },
            { size: 'Medium (2-10 acres)', users: 437, percentage: 35.0 },
            { size: 'Large (> 10 acres)', users: 187, percentage: 15.0 }
          ]
        }
      };

      res.json({ success: true, data: activity });
    } catch (error) {
      console.error('Error getting user activity:', error);
      res.status(500).json({ success: false, error: 'Failed to get user activity metrics' });
    }
  },

  // Record custom metric
  recordMetric: async (req, res) => {
    try {
      const { userId, metricType, metricValue, unit } = req.body;
      
      const result = await db.query(
        `INSERT INTO analytics_data (user_id, metric_type, metric_value, unit)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [userId, metricType, metricValue, unit]
      );

      res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error recording metric:', error);
      res.status(500).json({ success: false, error: 'Failed to record metric' });
    }
  },

  // Get historical data
  getHistoricalData: async (req, res) => {
    try {
      const { metricType } = req.params;
      const { userId, startDate, endDate, interval = 'daily' } = req.query;
      
      let query = 'SELECT * FROM analytics_data WHERE metric_type = $1';
      let params = [metricType];
      
      if (userId) {
        query += ' AND user_id = $2';
        params.push(userId);
      }
      
      if (startDate) {
        query += ` AND recorded_at >= $${params.length + 1}`;
        params.push(startDate);
      }
      
      if (endDate) {
        query += ` AND recorded_at <= $${params.length + 1}`;
        params.push(endDate);
      }
      
      query += ' ORDER BY recorded_at DESC';
      
      const result = await db.query(query, params);
      
      res.json({ 
        success: true, 
        data: {
          metricType,
          interval,
          records: result.rows
        }
      });
    } catch (error) {
      console.error('Error getting historical data:', error);
      res.status(500).json({ success: false, error: 'Failed to get historical data' });
    }
  },

  // Export analytics data
  exportAnalytics: async (req, res) => {
    try {
      const { format = 'json', startDate, endDate, metrics } = req.query;
      
      // Mock export data
      const exportData = {
        exportInfo: {
          generatedAt: new Date().toISOString(),
          format,
          dateRange: { startDate, endDate },
          requestedMetrics: metrics ? metrics.split(',') : ['all']
        },
        data: {
          summary: 'Analytics data export',
          recordCount: 1250,
          downloadUrl: `/api/analytics/downloads/export-${Date.now()}.${format}`
        }
      };

      res.json({ success: true, data: exportData });
    } catch (error) {
      console.error('Error exporting analytics:', error);
      res.status(500).json({ success: false, error: 'Failed to export analytics data' });
    }
  }
};

module.exports = analyticsController;
