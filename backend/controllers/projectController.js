const { pool } = require('../config/database');
const { logActivity } = require('../utils/activityLogger');
const { createNotificationForAll } = require('../utils/notificationHelper');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
exports.getProjects = async (req, res) => {
  try {
    const { category, is_published, search } = req.query;
    let query = `SELECT p.*, u.name as creator_name,
      (SELECT COUNT(*) FROM project_members pm WHERE pm.project_id = p.id) as member_count
      FROM projects p LEFT JOIN users u ON p.created_by = u.id WHERE 1=1`;
    const params = [];

    if (req.user && req.user.role !== 'owner') {
      query += ' AND p.is_published = TRUE';
    } else if (is_published !== undefined) {
      query += ' AND p.is_published = ?';
      params.push(is_published === 'true');
    }
    if (category) {
      query += ' AND p.category = ?';
      params.push(category);
    }
    if (search) {
      query += ' AND (p.title LIKE ? OR p.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY p.created_at DESC';
    const [projects] = await pool.query(query, params);
    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create project (Owner only)
// @route   POST /api/projects
// @access  Private (Owner)
exports.createProject = async (req, res) => {
  try {
    const { title, description, technologies, category, github_url, live_url, is_published } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO projects (title, description, technologies, category, github_url, live_url, image_url, is_published, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, technologies, category, github_url, live_url, image_url, is_published !== undefined ? is_published : true, req.user.id]
    );

    await logActivity(req.user.id, 'PROJECT_CREATED', 'projects', result.insertId, `Created project: ${title}`, req.ip);

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project: { id: result.insertId, title, image_url }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Public
exports.getProject = async (req, res) => {
  try {
    const [projects] = await pool.query(
      `SELECT p.*, u.name as creator_name, u.email as creator_email
       FROM projects p LEFT JOIN users u ON p.created_by = u.id WHERE p.id = ?`,
      [req.params.id]
    );
    if (projects.length === 0) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, project: projects[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update project (Owner only)
// @route   PUT /api/projects/:id
// @access  Private (Owner)
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, technologies, category, github_url, live_url, is_published } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    const fields = [];
    const params = [];
    const allowedFields = { title, description, technologies, category, github_url, live_url, is_published };

    for (const [key, value] of Object.entries(allowedFields)) {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    }

    if (image_url) {
      fields.push('image_url = ?');
      params.push(image_url);
    }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    params.push(id, req.user.id);
    const [result] = await pool.query(
      `UPDATE projects SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND created_by = ?`,
      params
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Project not found or not authorized' });
    }

    await logActivity(req.user.id, 'PROJECT_UPDATED', 'projects', id, `Updated project ID: ${id}`, req.ip);

    res.json({ success: true, message: 'Project updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete project (Owner only)
// @route   DELETE /api/projects/:id
// @access  Private (Owner)
exports.deleteProject = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM projects WHERE id = ? AND created_by = ?', [req.params.id, req.user.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Project not found or not authorized' });
    }

    await logActivity(req.user.id, 'PROJECT_DELETED', 'projects', req.params.id, `Deleted project ID: ${req.params.id}`, req.ip);

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};