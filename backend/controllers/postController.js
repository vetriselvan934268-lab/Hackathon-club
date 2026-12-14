const { pool } = require('../config/database');
const { logActivity } = require('../utils/activityLogger');
const { createNotificationForAll } = require('../utils/notificationHelper');

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
exports.getAnnouncements = async (req, res) => {
  try {
    const { is_published, search } = req.query;
    let query = `SELECT a.*, u.name as creator_name FROM announcements a LEFT JOIN users u ON a.created_by = u.id WHERE 1=1`;
    const params = [];

    if (req.user && req.user.role !== 'owner') {
      query += ' AND a.is_published = TRUE';
    } else if (is_published !== undefined) {
      query += ' AND a.is_published = ?';
      params.push(is_published === 'true');
    }
    if (search) {
      query += ' AND (a.title LIKE ? OR a.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY a.is_pinned DESC, a.created_at DESC';
    const [announcements] = await pool.query(query, params);
    const formatted = announcements.map(a => ({
      ...a,
      important_links: a.important_links ? JSON.parse(a.important_links) : []
    }));
    res.json({ success: true, announcements: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create announcement (Owner only)
// @route   POST /api/announcements
// @access  Private (Owner)
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, description, content, important_links, image_url, is_pinned, is_published } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO announcements (title, description, content, important_links, image_url, is_pinned, is_published, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, content, important_links ? JSON.stringify(important_links) : null, image_url, is_pinned || false, is_published !== undefined ? is_published : true, req.user.id]
    );

    if (is_published !== false) {
      await createNotificationForAll(
        'New Announcement',
        title,
        'announcement',
        `/announcements/${result.insertId}`
      );
    }

    await logActivity(req.user.id, 'ANNOUNCEMENT_CREATED', 'announcements', result.insertId, `Created announcement: ${title}`, req.ip);

    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      announcement: { id: result.insertId, title }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get announcement by ID
// @route   GET /api/announcements/:id
// @access  Public
exports.getAnnouncement = async (req, res) => {
  try {
    const [announcements] = await pool.query(
      `SELECT a.*, u.name as creator_name, u.email as creator_email
       FROM announcements a LEFT JOIN users u ON a.created_by = u.id WHERE a.id = ?`,
      [req.params.id]
    );
    if (announcements.length === 0) {
      return res.status(404).json({ success: false, message: 'Announcement not found' });
    }
    announcements[0].important_links = announcements[0].important_links ? JSON.parse(announcements[0].important_links) : [];
    res.json({ success: true, announcement: announcements[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update announcement (Owner only)
// @route   PUT /api/announcements/:id
// @access  Private (Owner)
exports.updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, content, important_links, image_url, is_pinned, is_published } = req.body;

    const fields = [];
    const params = [];
    const allowedFields = { title, description, content, important_links, image_url, is_pinned, is_published };

    for (const [key, value] of Object.entries(allowedFields)) {
      if (value !== undefined) {
        let val = value;
        if (key === 'important_links' && typeof value === 'object') val = JSON.stringify(value);
        fields.push(`${key} = ?`);
        params.push(val);
      }
    }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    params.push(id, req.user.id);
    const [result] = await pool.query(
      `UPDATE announcements SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND created_by = ?`,
      params
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Announcement not found or not authorized' });
    }

    await logActivity(req.user.id, 'ANNOUNCEMENT_UPDATED', 'announcements', id, `Updated announcement ID: ${id}`, req.ip);

    res.json({ success: true, message: 'Announcement updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete announcement (Owner only)
// @route   DELETE /api/announcements/:id
// @access  Private (Owner)
exports.deleteAnnouncement = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM announcements WHERE id = ? AND created_by = ?', [req.params.id, req.user.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Announcement not found or not authorized' });
    }

    await logActivity(req.user.id, 'ANNOUNCEMENT_DELETED', 'announcements', req.params.id, `Deleted announcement ID: ${req.params.id}`, req.ip);

    res.json({ success: true, message: 'Announcement deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};