const { pool } = require('../config/database');

const Contact = {
  async create(contactData) {
    const { name, email, subject, message } = contactData;
    const [result] = await pool.query(
      'INSERT INTO contact_messages (name, email, subject, message, status) VALUES (?, ?, ?, ?, ?)',
      [name, email, subject, message, 'new']
    );
    return result.insertId;
  },

  async getAll(filters = {}) {
    let query = 'SELECT * FROM contact_messages WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }
    if (filters.search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR subject LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
    }

    query += ' ORDER BY created_at DESC';
    const [messages] = await pool.query(query, params);
    return messages;
  },

  async findById(id) {
    const [messages] = await pool.query('SELECT * FROM contact_messages WHERE id = ?', [id]);
    return messages[0];
  },

  async update(id, updateData) {
    const fields = [];
    const params = [];

    const allowedFields = ['status', 'owner_reply'];
    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    }

    if (fields.length === 0) return false;

    if (updateData.status === 'replied') {
      fields.push('replied_at = ?');
      params.push(new Date());
    }

    params.push(id);
    const [result] = await pool.query(`UPDATE contact_messages SET ${fields.join(', ')} WHERE id = ?`, params);
    return result.affectedRows > 0;
  },

  async delete(id) {
    const [result] = await pool.query('DELETE FROM contact_messages WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = Contact;