const db = require('../db');
const { irrigationData, generateRecommendation } = require('../data/irrigationData');

const irrigationController = {
  // Get all irrigation schedules
  getSchedules: async (req, res) => {
    try {
      const { userId } = req.query;
      let query = 'SELECT * FROM irrigation_schedules';
      let params = [];
      
      if (userId) {
        query += ' WHERE user_id = $1';
        params = [userId];
      }
      
      query += ' ORDER BY created_at DESC';
      
      const result = await db.query(query, params);
      res.json({ success: true, data: result.rows });
    } catch (error) {
      console.error('Error fetching irrigation schedules:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch irrigation schedules' });
    }
  },

  // Get irrigation schedule by ID
  getScheduleById: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await db.query('SELECT * FROM irrigation_schedules WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Schedule not found' });
      }
      
      res.json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error fetching irrigation schedule:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch irrigation schedule' });
    }
  },

  // Create new irrigation schedule
  createSchedule: async (req, res) => {
    try {
      const { user_id, crop_id, schedule_name, water_amount, frequency, start_time, duration } = req.body;
      
      const result = await db.query(
        `INSERT INTO irrigation_schedules (user_id, crop_id, schedule_name, water_amount, frequency, start_time, duration)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
        [user_id, crop_id, schedule_name, water_amount, frequency, start_time, duration]
      );
      
      res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error creating irrigation schedule:', error);
      res.status(500).json({ success: false, error: 'Failed to create irrigation schedule' });
    }
  },

  // Update irrigation schedule
  updateSchedule: async (req, res) => {
    try {
      const { id } = req.params;
      const { schedule_name, water_amount, frequency, start_time, duration, is_active } = req.body;
      
      const result = await db.query(
        `UPDATE irrigation_schedules 
         SET schedule_name = $1, water_amount = $2, frequency = $3, start_time = $4, duration = $5, is_active = $6
         WHERE id = $7 RETURNING *`,
        [schedule_name, water_amount, frequency, start_time, duration, is_active, id]
      );
      
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Schedule not found' });
      }
      
      res.json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error('Error updating irrigation schedule:', error);
      res.status(500).json({ success: false, error: 'Failed to update irrigation schedule' });
    }
  },

  // Delete irrigation schedule
  deleteSchedule: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await db.query('DELETE FROM irrigation_schedules WHERE id = $1 RETURNING *', [id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Schedule not found' });
      }
      
      res.json({ success: true, message: 'Schedule deleted successfully' });
    } catch (error) {
      console.error('Error deleting irrigation schedule:', error);
      res.status(500).json({ success: false, error: 'Failed to delete irrigation schedule' });
    }
  },

  // Get irrigation recommendations
  getRecommendations: async (req, res) => {
    try {
      const { cropType, soilType, weather } = req.query;
      
      // Mock recommendations based on parameters
      const recommendations = [
        {
          id: 1,
          title: 'Optimal Watering Schedule',
          description: `For ${cropType || 'your crop'} in ${soilType || 'current soil'} conditions, water every 2-3 days`,
          water_amount: '2.5L per plant',
          frequency: 'Every 2-3 days',
          best_time: '6:00 AM - 8:00 AM'
        },
        {
          id: 2,
          title: 'Weather-Based Adjustment',
          description: 'Reduce watering by 30% due to recent rainfall',
          water_amount: '1.8L per plant',
          frequency: 'Every 4 days',
          best_time: '6:00 AM - 8:00 AM'
        }
      ];
      
      res.json({ success: true, data: recommendations });
    } catch (error) {
      console.error('Error fetching irrigation recommendations:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch recommendations' });
    }
  },

  // Start irrigation manually
  startIrrigation: async (req, res) => {
    try {
      const { id } = req.params;
      
      // Update schedule status and emit socket event
      await db.query('UPDATE irrigation_schedules SET is_active = true WHERE id = $1', [id]);
      
      // Emit real-time update
      req.io.emit('irrigation-started', { scheduleId: id, timestamp: new Date() });
      
      res.json({ success: true, message: 'Irrigation started successfully' });
    } catch (error) {
      console.error('Error starting irrigation:', error);
      res.status(500).json({ success: false, error: 'Failed to start irrigation' });
    }
  },

  // Stop irrigation manually
  stopIrrigation: async (req, res) => {
    try {
      const { id } = req.params;
      
      // Update schedule status and emit socket event
      await db.query('UPDATE irrigation_schedules SET is_active = false WHERE id = $1', [id]);
      
      // Emit real-time update
      req.io.emit('irrigation-stopped', { scheduleId: id, timestamp: new Date() });
      
      res.json({ success: true, message: 'Irrigation stopped successfully' });
    } catch (error) {
      console.error('Error stopping irrigation:', error);
      res.status(500).json({ success: false, error: 'Failed to stop irrigation' });
    }
  },

  // Get irrigation status
  getIrrigationStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await db.query('SELECT is_active, schedule_name FROM irrigation_schedules WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Schedule not found' });
      }
      
      const schedule = result.rows[0];
      res.json({ 
        success: true, 
        data: {
          id,
          name: schedule.schedule_name,
          status: schedule.is_active ? 'active' : 'inactive',
          last_updated: new Date()
        }
      });
    } catch (error) {
      console.error('Error fetching irrigation status:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch irrigation status' });
    }
  },

  // Get irrigation requirements by crop and soil type
  getIrrigationRequirements: async (req, res) => {
    try {
      const { soilType, cropType } = req.body;
      
      // Validate input
      if (!soilType || !cropType) {
        return res.status(400).json({ 
          success: false, 
          error: 'Both soilType and cropType are required' 
        });
      }

      // Normalize input to match dataset keys
      const normalizedCrop = cropType.charAt(0).toUpperCase() + cropType.slice(1).toLowerCase();
      const normalizedSoil = soilType.charAt(0).toUpperCase() + soilType.slice(1).toLowerCase();

      // Check if crop exists in dataset
      if (!irrigationData[normalizedCrop]) {
        return res.status(404).json({
          success: false,
          message: "Data not available for selected soil and crop.",
          availableCrops: Object.keys(irrigationData)
        });
      }

      // Check if soil type exists for the crop
      if (!irrigationData[normalizedCrop][normalizedSoil]) {
        return res.status(404).json({
          success: false,
          message: "Data not available for selected soil and crop.",
          availableSoils: Object.keys(irrigationData[normalizedCrop])
        });
      }

      const data = irrigationData[normalizedCrop][normalizedSoil];
      const recommendation = generateRecommendation(normalizedCrop, normalizedSoil, data);

      // Format response according to requirements
      const response = {
        success: true,
        data: {
          crop: normalizedCrop,
          soil: normalizedSoil,
          waterPerIrrigation: data.waterPerIrrigation,
          irrigationFrequency: data.irrigationFrequency,
          totalWaterRequirement: data.totalWaterRequirement,
          irrigationCycles: data.irrigationCycles,
          recommendation: recommendation
        }
      };

      res.json(response);
    } catch (error) {
      console.error('Error fetching irrigation requirements:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch irrigation requirements' 
      });
    }
  }
};

module.exports = irrigationController;
