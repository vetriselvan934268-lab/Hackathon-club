const { pool } = require('../config/database');
const { logActivity } = require('../utils/activityLogger');
const { createNotificationForAll } = require('../utils/notificationHelper');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM hackathon_events WHERE 1=1';
    const params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ? OR venue LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY event_date ASC';
    const [events] = await pool.query(query, params);
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create event (Owner only)
// @route   POST /api/events
// @access  Private (Owner)
exports.createEvent = async (req, res) => {
  try {
    const { title, description, event_date, registration_deadline, venue, event_type, registration_link, status } = req.body;
    const banner_url = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !description || !event_date) {
      return res.status(400).json({ success: false, message: 'Title, description and event date are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO hackathon_events (title, description, event_date, registration_deadline, venue, event_type, registration_link, banner_url, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, event_date, registration_deadline, venue, event_type || 'offline', registration_link, banner_url, status || 'upcoming', req.user.id]
    );

    await createNotificationForAll(
      'New Hackathon Event Created',
      `A new event "${title}" has been created. Check it out!`,
      'announcement',
      `/events/${result.insertId}`
    );

    await logActivity(req.user.id, 'EVENT_CREATED', 'hackathon_events', result.insertId, `Created event: ${title}`, req.ip);

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      event: { id: result.insertId, title, banner_url }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get event by ID
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res) => {
  try {
    const [events] = await pool.query('SELECT * FROM hackathon_events WHERE id = ?', [req.params.id]);
    if (events.length === 0) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    res.json({ success: true, event: events[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update event (Owner only)
// @route   PUT /api/events/:id
// @access  Private (Owner)
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, event_date, registration_deadline, venue, event_type, registration_link, status } = req.body;
    const banner_url = req.file ? `/uploads/${req.file.filename}` : null;

    const fields = [];
    const params = [];
    const allowedFields = { title, description, event_date, registration_deadline, venue, event_type, registration_link, status };

    for (const [key, value] of Object.entries(allowedFields)) {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    }

    if (banner_url) {
      fields.push('banner_url = ?');
      params.push(banner_url);
    }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    params.push(id, req.user.id);
    const [result] = await pool.query(
      `UPDATE hackathon_events SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND created_by = ?`,
      params
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Event not found or not authorized' });
    }

    await logActivity(req.user.id, 'EVENT_UPDATED', 'hackathon_events', id, `Updated event ID: ${id}`, req.ip);

    res.json({ success: true, message: 'Event updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete event (Owner only)
// @route   DELETE /api/events/:id
// @access  Private (Owner)
exports.deleteEvent = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM hackathon_events WHERE id = ? AND created_by = ?', [req.params.id, req.user.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Event not found or not authorized' });
    }

    await logActivity(req.user.id, 'EVENT_DELETED', 'hackathon_events', req.params.id, `Deleted event ID: ${req.params.id}`, req.ip);

    res.json({ success: true, message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};