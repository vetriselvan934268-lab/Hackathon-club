const { pool } = require('../config/database');

const logActivity = async (userId, action, entityType, entityId, details, ipAddress) => {
  try {
    await pool.query(
      'INSERT INTO activity_logs (user_id, action, entity_type, entity_id, details, ip_address) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, action, entityType, entityId, details, ipAddress]
    );
  } catch (error) {
    console.error('Activity log error:', error.message);
  }
};

module.exports = { logActivity };