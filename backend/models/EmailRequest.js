const { pool } = require('../config/database');

const EmailRequest = {
  async create(requestData, userId) {
    const { subject, recipient_email, description, reason, priority } = requestData;
    const [result] = await pool.query(
      'INSERT INTO email_requests (user_id, subject, recipient_email, description, reason, priority, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, subject, recipient_email, description, reason, priority || 'medium', 'pending']
    );
    return result.insertId;
  },

  async getAll(filters = {}) {
    let query = `SELECT er.*, u.name as requester_name, u.email as requester_email,
      r.name as reviewer_name
      FROM email_requests er
      LEFT JOIN users u ON er.user_id = u.id
      LEFT JOIN users r ON er.reviewed_by = r.id WHERE 1=1`;
    const params = [];

    if (filters.status) {
      query += ' AND er.status = ?';
      params.push(filters.status);
    }
    if (filters.priority) {
      query += ' AND er.priority = ?';
      params.push(filters.priority);
    }

    query += ' ORDER BY er.created_at DESC';
    const [requests] = await pool.query(query, params);
    return requests;
  },

  async findById(id) {
    const [requests] = await pool.query(
      `SELECT er.*, u.name as requester_name, u.email as requester_email
       FROM email_requests er LEFT JOIN users u ON er.user_id = u.id WHERE er.id = ?`,
      [id]
    );
    return requests[0];
  },

  async update(id, updateData, reviewerId) {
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

    const now = new Date();
    if (updateData.status === 'approved' || updateData.status === 'rejected') {
      fields.push('reviewed_by = ?', 'reviewed_at = ?');
      params.push(reviewerId, now);
    }
    if (updateData.status === 'sent') {
      fields.push('sent_at = ?');
      params.push(now);
    }

    params.push(id);
    const [result] = await pool.query(`UPDATE email_requests SET ${fields.join(', ')} WHERE id = ?`, params);
    return result.affectedRows > 0;
  },

  async delete(id) {
    const [result] = await pool.query('DELETE FROM email_requests WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async getStats() {
    const [pending] = await pool.query("SELECT COUNT(*) as count FROM email_requests WHERE status = 'pending'");
    const [approved] = await pool.query("SELECT COUNT(*) as count FROM email_requests WHERE status = 'approved'");
    const [rejected] = await pool.query("SELECT COUNT(*) as count FROM email_requests WHERE status = 'rejected'");
    const [sent] = await pool.query("SELECT COUNT(*) as count FROM email_requests WHERE status = 'sent'");
    return { pending: pending[0].count, approved: approved[0].count, rejected: rejected[0].count, sent: sent[0].count };
  }
};

module.exports = EmailRequest;