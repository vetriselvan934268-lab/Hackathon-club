const { pool } = require('../config/database');

const Project = {
  async create(projectData, userId) {
    const { title, description, technologies, category, github_url, live_url, image_url, is_published } = projectData;
    const [result] = await pool.query(
      'INSERT INTO projects (title, description, technologies, category, github_url, live_url, image_url, is_published, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, technologies, category, github_url, live_url, image_url, is_published !== undefined ? is_published : true, userId]
    );
    return result.insertId;
  },

  async getAll(filters = {}) {
    let query = `SELECT p.*, u.name as creator_name, u.email as creator_email,
      (SELECT COUNT(*) FROM project_members pm WHERE pm.project_id = p.id) as member_count
      FROM projects p LEFT JOIN users u ON p.created_by = u.id WHERE 1=1`;
    const params = [];

    if (filters.is_published !== undefined) {
      query += ' AND p.is_published = ?';
      params.push(filters.is_published);
    }
    if (filters.category) {
      query += ' AND p.category = ?';
      params.push(filters.category);
    }
    if (filters.search) {
      query += ' AND (p.title LIKE ? OR p.description LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    query += ' ORDER BY p.created_at DESC';
    const [projects] = await pool.query(query, params);
    return projects;
  },

  async findById(id) {
    const [projects] = await pool.query(
      `SELECT p.*, u.name as creator_name, u.email as creator_email
       FROM projects p LEFT JOIN users u ON p.created_by = u.id WHERE p.id = ?`,
      [id]
    );
    return projects[0];
  },

  async update(id, updateData, userId) {
    const fields = [];
    const params = [];

    const allowedFields = ['title', 'description', 'technologies', 'category', 'github_url', 'live_url', 'image_url', 'is_published'];
    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    }

    if (fields.length === 0) return false;

    params.push(id);
    const [result] = await pool.query(`UPDATE projects SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND created_by = ?`, [...params, userId]);
    return result.affectedRows > 0;
  },

  async delete(id, userId) {
    const [result] = await pool.query('DELETE FROM projects WHERE id = ? AND created_by = ?', [id, userId]);
    return result.affectedRows > 0;
  },

  async addMember(projectId, userId, role = 'Member') {
    const [result] = await pool.query(
      'INSERT IGNORE INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)',
      [projectId, userId, role]
    );
    return result.affectedRows > 0;
  },

  async getMembers(projectId) {
    const [members] = await pool.query(
      `SELECT u.id, u.name, u.email, u.avatar, pm.role, pm.joined_at
       FROM project_members pm JOIN users u ON pm.user_id = u.id WHERE pm.project_id = ?`,
      [projectId]
    );
    return members;
  }
};

module.exports = Project;