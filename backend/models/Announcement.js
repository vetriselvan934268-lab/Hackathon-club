const { pool } = require('../config/database');

const Announcement = {
  async create(announcementData, userId) {
    const { title, description, content, important_links, image_url, is_pinned, is_published } = announcementData;
    const [result] = await pool.query(
      'INSERT INTO announcements (title, description, content, important_links, image_url, is_pinned, is_published, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, content, important_links ? JSON.stringify(important_links) : null, image_url, is_pinned || false, is_published !== undefined ? is_published : true, userId]
    );
    return result.insertId;
  },

  async getAll(filters = {}) {
    let query = 'SELECT a.*, u.name as creator_name FROM announcements a LEFT JOIN users u ON a.created_by = u.id WHERE 1=1';
    const params = [];

    if (filters.is_published !== undefined) {
      query += ' AND a.is_published = ?';
      params.push(filters.is_published);
    }
    if (filters.search) {
      query += ' AND (a.title LIKE ? OR a.description LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    query += ' ORDER BY a.is_pinned DESC, a.created_at DESC';
    const [announcements] = await pool.query(query, params);
    return announcements.map(a => ({
      ...a,
      important_links: a.important_links ? JSON.parse(a.important_links) : []
    }));
  },

  async findById(id) {
    const [announcements] = await pool.query(
      `SELECT a.*, u.name as creator_name, u.email as creator_email
       FROM announcements a LEFT JOIN users u ON a.created_by = u.id WHERE a.id = ?`,
      [id]
    );
    if (announcements[0]) {
      announcements[0].important_links = announcements[0].important_links ? JSON.parse(announcements[0].important_links) : [];
    }
    return announcements[0];
  },

  async update(id, updateData, userId) {
    const fields = [];
    const params = [];

    const allowedFields = ['title', 'description', 'content', 'important_links', 'image_url', 'is_pinned', 'is_published'];
    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) {
        let val = value;
        if (key === 'important_links' && typeof value === 'object') val = JSON.stringify(value);
        fields.push(`${key} = ?`);
        params.push(val);
      }
    }

    if (fields.length === 0) return false;

    params.push(id, userId);
    const [result] = await pool.query(`UPDATE announcements SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND created_by = ?`, params);
    return result.affectedRows > 0;
  },

  async delete(id, userId) {
    const [result] = await pool.query('DELETE FROM announcements WHERE id = ? AND created_by = ?', [id, userId]);
    return result.affectedRows > 0;
  },

  async getStats() {
    const [total] = await pool.query('SELECT COUNT(*) as count FROM announcements');
    const [published] = await pool.query("SELECT COUNT(*) as count FROM announcements WHERE is_published = TRUE");
    const [pinned] = await pool.query("SELECT COUNT(*) as count FROM announcements WHERE is_pinned = TRUE");
    return { total: total[0].count, published: published[0].count, pinned: pinned[0].count };
  }
};

module.exports = Announcement;