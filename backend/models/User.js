const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = {
  async create(userData) {
    const { name, email, password, role = 'member', phone, department, year_of_study } = userData;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone, department, year_of_study, is_active, is_approved) VALUES (?, ?, ?, ?, ?, ?, ?, FALSE, FALSE)',
      [name, email, hashedPassword, role, phone, department, year_of_study]
    );
    return result.insertId;
  },

  async findByEmail(email) {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return users[0];
  },

  async findById(id) {
    const [users] = await pool.query(
      'SELECT id, name, email, role, is_active, is_approved, avatar, phone, department, year_of_study, created_at FROM users WHERE id = ?',
      [id]
    );
    return users[0];
  },

  async getAll(filters = {}) {
    let query = 'SELECT id, name, email, role, is_active, is_approved, avatar, phone, department, year_of_study, created_at FROM users WHERE 1=1';
    const params = [];

    if (filters.role) {
      query += ' AND role = ?';
      params.push(filters.role);
    }
    if (filters.search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR department LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
    }

    query += ' ORDER BY created_at DESC';
    const [users] = await pool.query(query, params);
    return users;
  },

  async update(id, updateData) {
    const fields = [];
    const params = [];

    const allowedFields = ['name', 'email', 'phone', 'department', 'year_of_study', 'avatar', 'is_active', 'is_approved'];
    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    }

    if (fields.length === 0) return false;

    params.push(id);
    const [result] = await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, params);
    return result.affectedRows > 0;
  },

  async updatePassword(id, hashedPassword) {
    const [result] = await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, id]);
    return result.affectedRows > 0;
  },

  async delete(id) {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async activate(token) {
    const [result] = await pool.query(
      'UPDATE users SET is_active = TRUE, email_verification_token = NULL WHERE email_verification_token = ? AND is_active = FALSE',
      [token]
    );
    return result.affectedRows > 0;
  },

  async generateToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });
  },

  async comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  },

  async getStats() {
    const [totalMembers] = await pool.query("SELECT COUNT(*) as count FROM users WHERE role = 'member'");
    const [totalOwners] = await pool.query("SELECT COUNT(*) as count FROM users WHERE role = 'owner'");
    const [pendingActivations] = await pool.query("SELECT COUNT(*) as count FROM users WHERE is_active = FALSE");
    return {
      totalMembers: totalMembers[0].count,
      totalOwners: totalOwners[0].count,
      pendingActivations: pendingActivations[0].count
    };
  }
};

module.exports = User;