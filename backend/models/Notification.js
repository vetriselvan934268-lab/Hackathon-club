const { pool } = require('../config/database');

const Notification = {
  async create(notificationData) {
    const { user_id, title, message, type = 'info', link } = notificationData;
    const [result] = await pool.query(
      'INSERT INTO notifications (user_id, title, message, type, link) VALUES (?, ?, ?, ?, ?)',
      [user_id, title, message, type, link]
    );
    return result.insertId;
  },

  async getByUser(userId, filters = {}) {
    let query = 'SELECT * FROM notifications WHERE user_id = ?';
    const params = [userId];

    if (filters.is_read !== undefined) {
      query += ' AND is_read = ?';
      params.push(filters.is_read);
    }

    query += ' ORDER BY created_at DESC';
    const [notifications] = await pool.query(query, params);
    return notifications;
  },

  async markAsRead(id, userId) {
    const [result] = await pool.query('UPDATE notifications SET is_read = TRUE WHERE id = ? AND user_id = ?', [id, userId]);
    return result.affectedRows > 0;
  },

  async markAllAsRead(userId) {
    const [result] = await pool.query('UPDATE notifications SET is_read = TRUE WHERE user_id = ? AND is_read = FALSE', [userId]);
    return result.affectedRows;
  },

  async getUnreadCount(userId) {
    const [result] = await pool.query('SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE', [userId]);
    return result[0].count;
  }
};

module.exports = Notification;