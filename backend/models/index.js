const db = require('../db');

// User model
const User = {
  create: async (userData) => {
    const { name, email, phone, location, password } = userData;
    const result = await db.query(
      'INSERT INTO users (name, email, phone, location, password) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, phone, location, created_at, updated_at',
      [name, email, phone, location, password]
    );
    return result.rows[0];
  },

  findById: async (id) => {
    const result = await db.query('SELECT id, name, email, phone, location, created_at, updated_at FROM users WHERE id = $1', [id]);
    return result.rows[0];
  },

  findByIdWithPassword: async (id) => {
    const result = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
  },

  findByEmail: async (email) => {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  },

  findByEmailPublic: async (email) => {
    const result = await db.query('SELECT id, name, email, phone, location, created_at, updated_at FROM users WHERE email = $1', [email]);
    return result.rows[0];
  },

  update: async (id, userData) => {
    const { name, email, phone, location } = userData;
    const result = await db.query(
      'UPDATE users SET name = $1, email = $2, phone = $3, location = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING id, name, email, phone, location, created_at, updated_at',
      [name, email, phone, location, id]
    );
    return result.rows[0];
  },

  updatePassword: async (id, hashedPassword) => {
    const result = await db.query(
      'UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id',
      [hashedPassword, id]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    const result = await db.query('DELETE FROM users WHERE id = $1 RETURNING id, name, email', [id]);
    return result.rows[0];
  },

  getAllUsers: async (limit = 50, offset = 0) => {
    const result = await db.query(
      'SELECT id, name, email, phone, location, created_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  },

  getUserStats: async () => {
    const result = await db.query(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(CASE WHEN created_at >= NOW() - INTERVAL '30 days' THEN 1 END) as new_users_30_days,
        COUNT(CASE WHEN created_at >= NOW() - INTERVAL '7 days' THEN 1 END) as new_users_7_days
      FROM users
    `);
    return result.rows[0];
  }
};

// Crop model
const Crop = {
  create: async (cropData) => {
    const { name, type, season, soil_type, water_requirement, growth_duration } = cropData;
    const result = await db.query(
      'INSERT INTO crops (name, type, season, soil_type, water_requirement, growth_duration) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, type, season, soil_type, water_requirement, growth_duration]
    );
    return result.rows[0];
  },

  findAll: async () => {
    const result = await db.query('SELECT * FROM crops ORDER BY name');
    return result.rows;
  },

  findById: async (id) => {
    const result = await db.query('SELECT * FROM crops WHERE id = $1', [id]);
    return result.rows[0];
  },

  findBySoilType: async (soilType) => {
    const result = await db.query('SELECT * FROM crops WHERE soil_type = $1', [soilType]);
    return result.rows;
  },

  findBySeason: async (season) => {
    const result = await db.query('SELECT * FROM crops WHERE season = $1', [season]);
    return result.rows;
  }
};

// PestDetection model
const PestDetection = {
  create: async (detectionData) => {
    const { user_id, crop_name, disease_detected, confidence_score, image_path, recommendations } = detectionData;
    const result = await db.query(
      'INSERT INTO pest_detections (user_id, crop_name, disease_detected, confidence_score, image_path, recommendations) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [user_id, crop_name, disease_detected, confidence_score, image_path, recommendations]
    );
    return result.rows[0];
  },

  findByUserId: async (userId, limit = 10) => {
    const result = await db.query(
      'SELECT * FROM pest_detections WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2',
      [userId, limit]
    );
    return result.rows;
  },

  findById: async (id) => {
    const result = await db.query('SELECT * FROM pest_detections WHERE id = $1', [id]);
    return result.rows[0];
  },

  getStatistics: async (timeRange = '30 days') => {
    const result = await db.query(
      `SELECT 
        disease_detected,
        COUNT(*) as count,
        AVG(confidence_score) as avg_confidence
       FROM pest_detections 
       WHERE created_at >= NOW() - INTERVAL '${timeRange}'
       GROUP BY disease_detected
       ORDER BY count DESC`
    );
    return result.rows;
  }
};

// WeatherAlert model
const WeatherAlert = {
  create: async (alertData) => {
    const { location, alert_type, severity, message, temperature, humidity, wind_speed, expires_at } = alertData;
    const result = await db.query(
      'INSERT INTO weather_alerts (location, alert_type, severity, message, temperature, humidity, wind_speed, expires_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [location, alert_type, severity, message, temperature, humidity, wind_speed, expires_at]
    );
    return result.rows[0];
  },

  findActive: async (location = null) => {
    let query = 'SELECT * FROM weather_alerts WHERE is_active = true AND (expires_at IS NULL OR expires_at > NOW())';
    let params = [];
    
    if (location) {
      query += ' AND location = $1';
      params = [location];
    }
    
    query += ' ORDER BY created_at DESC';
    
    const result = await db.query(query, params);
    return result.rows;
  },

  update: async (id, alertData) => {
    const { alert_type, severity, message, is_active } = alertData;
    const result = await db.query(
      'UPDATE weather_alerts SET alert_type = $1, severity = $2, message = $3, is_active = $4 WHERE id = $5 RETURNING *',
      [alert_type, severity, message, is_active, id]
    );
    return result.rows[0];
  },

  deactivate: async (id) => {
    const result = await db.query(
      'UPDATE weather_alerts SET is_active = false WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }
};

// IrrigationSchedule model
const IrrigationSchedule = {
  create: async (scheduleData) => {
    const { user_id, crop_id, schedule_name, water_amount, frequency, start_time, duration } = scheduleData;
    const result = await db.query(
      'INSERT INTO irrigation_schedules (user_id, crop_id, schedule_name, water_amount, frequency, start_time, duration) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [user_id, crop_id, schedule_name, water_amount, frequency, start_time, duration]
    );
    return result.rows[0];
  },

  findByUserId: async (userId) => {
    const result = await db.query(
      'SELECT * FROM irrigation_schedules WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  },

  findActive: async (userId = null) => {
    let query = 'SELECT * FROM irrigation_schedules WHERE is_active = true';
    let params = [];
    
    if (userId) {
      query += ' AND user_id = $1';
      params = [userId];
    }
    
    const result = await db.query(query, params);
    return result.rows;
  },

  update: async (id, scheduleData) => {
    const { schedule_name, water_amount, frequency, start_time, duration, is_active } = scheduleData;
    const result = await db.query(
      'UPDATE irrigation_schedules SET schedule_name = $1, water_amount = $2, frequency = $3, start_time = $4, duration = $5, is_active = $6 WHERE id = $7 RETURNING *',
      [schedule_name, water_amount, frequency, start_time, duration, is_active, id]
    );
    return result.rows[0];
  }
};

// Recommendation model
const Recommendation = {
  create: async (recommendationData) => {
    const { user_id, recommendation_type, title, description, priority } = recommendationData;
    const result = await db.query(
      'INSERT INTO recommendations (user_id, recommendation_type, title, description, priority) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [user_id, recommendation_type, title, description, priority]
    );
    return result.rows[0];
  },

  findByUserId: async (userId, limit = 10) => {
    const result = await db.query(
      'SELECT * FROM recommendations WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2',
      [userId, limit]
    );
    return result.rows;
  },

  markAsRead: async (id) => {
    const result = await db.query(
      'UPDATE recommendations SET is_read = true WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  },

  findUnread: async (userId) => {
    const result = await db.query(
      'SELECT * FROM recommendations WHERE user_id = $1 AND is_read = false ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }
};

// AnalyticsData model
const AnalyticsData = {
  record: async (analyticsData) => {
    const { user_id, metric_type, metric_value, unit } = analyticsData;
    const result = await db.query(
      'INSERT INTO analytics_data (user_id, metric_type, metric_value, unit) VALUES ($1, $2, $3, $4) RETURNING *',
      [user_id, metric_type, metric_value, unit]
    );
    return result.rows[0];
  },

  findByMetricType: async (metricType, userId = null, startDate = null, endDate = null) => {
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
    return result.rows;
  },

  getAggregatedData: async (metricType, aggregation = 'AVG', timeRange = '30 days') => {
    const result = await db.query(
      `SELECT 
        DATE_TRUNC('day', recorded_at) as date,
        ${aggregation}(metric_value) as value,
        unit
       FROM analytics_data 
       WHERE metric_type = $1 AND recorded_at >= NOW() - INTERVAL '${timeRange}'
       GROUP BY DATE_TRUNC('day', recorded_at), unit
       ORDER BY date`,
      [metricType]
    );
    return result.rows;
  }
};

module.exports = {
  User,
  Crop,
  PestDetection,
  WeatherAlert,
  IrrigationSchedule,
  Recommendation,
  AnalyticsData
};
