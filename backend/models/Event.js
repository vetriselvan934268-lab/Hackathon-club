const { pool } = require('../config/database');

const Event = {
  async create(eventData, userId) {
    const { title, description, event_date, registration_deadline, venue, event_type, registration_link, banner_url, status } = eventData;
    const [result] = await pool.query(
      'INSERT INTO hackathon_events (title, description, event_date, registration_deadline, venue, event_type, registration_link, banner_url, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, event_date, registration_deadline, venue, event_type, registration_link, banner_url, status || 'upcoming', userId]
    );
    return result.insertId;
  },

  async getAll(filters = {}) {
    let query = 'SELECT *, (SELECT COUNT(*) FROM hackathon_events he2 WHERE he2.status = he.status) as status_count FROM hackathon_events he WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }
    if (filters.search) {
      query += ' AND (title LIKE ? OR description LIKE ? OR venue LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
    }

    query += ' ORDER BY event_date ASC';
    const [events] = await pool.query(query, params);
    return events;
  },

  async findById(id) {
    const [events] = await pool.query('SELECT * FROM hackathon_events WHERE id = ?', [id]);
    return events[0];
  },

  async update(id, updateData, userId) {
    const fields = [];
    const params = [];

    const allowedFields = ['title', 'description', 'event_date', 'registration_deadline', 'venue', 'event_type', 'registration_link', 'banner_url', 'status'];
    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    }

    if (fields.length === 0) return false;

    params.push(id, userId);
    const [result] = await pool.query(`UPDATE hackathon_events SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND created_by = ?`, params);
    return result.affectedRows > 0;
  },

  async delete(id, userId) {
    const [result] = await pool.query('DELETE FROM hackathon_events WHERE id = ? AND created_by = ?', [id, userId]);
    return result.affectedRows > 0;
  },

  async getStats() {
    const [upcoming] = await pool.query("SELECT COUNT(*) as count FROM hackathon_events WHERE status = 'upcoming'");
    const [ongoing] = await pool.query("SELECT COUNT(*) as count FROM hackathon_events WHERE status = 'ongoing'");
    const [completed] = await pool.query("SELECT COUNT(*) as count FROM hackathon_events WHERE status = 'completed'");
    return { upcoming: upcoming[0].count, ongoing: ongoing[0].count, completed: completed[0].count };
  }
};

module.exports = Event;