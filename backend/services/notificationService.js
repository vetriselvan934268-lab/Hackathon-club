const { pool } = require('../config/database');

const createNotification = async (userId, title, message, type = 'info', link = null) => {
  try {
    await pool.query(
      'INSERT INTO notifications (user_id, title, message, type, link) VALUES (?, ?, ?, ?, ?)',
      [userId, title, message, type, link]
    );
  } catch (error) {
    console.error('Notification error:', error.message);
  }
};

const createNotificationForAll = async (title, message, type = 'announcement', link = null) => {
  try {
    const [users] = await pool.query('SELECT id FROM users WHERE is_active = TRUE AND role = ?', ['member']);
    for (const user of users) {
      await createNotification(user.id, title, message, type, link);
    }
  } catch (error) {
    console.error('Bulk notification error:', error.message);
  }
};

module.exports = { createNotification, createNotificationForAll };