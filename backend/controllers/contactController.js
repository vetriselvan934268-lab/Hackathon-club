const { pool } = require('../config/database');
const { logActivity } = require('../utils/activityLogger');

// @desc    Submit contact message (Public)
// @route   POST /api/contact
// @access  Public
exports.createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO contact_messages (name, email, subject, message, status) VALUES (?, ?, ?, ?, ?)',
      [name, email, subject, message, 'new']
    );

    await logActivity(null, 'CONTACT_SUBMITTED', 'contact_messages', result.insertId, `Contact from: ${name} (${email})`, req.ip);

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      contact: { id: result.insertId, name, email, subject, status: 'new' }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all contact messages (Owner only)
// @route   GET /api/contact
// @access  Private (Owner)
exports.getContacts = async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM contact_messages WHERE 1=1';
    const params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR subject LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY created_at DESC';
    const [messages] = await pool.query(query, params);
    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get contact by ID (Owner only)
// @route   GET /api/contact/:id
// @access  Private (Owner)
exports.getContact = async (req, res) => {
  try {
    const [messages] = await pool.query('SELECT * FROM contact_messages WHERE id = ?', [req.params.id]);
    if (messages.length === 0) {
      return res.status(404).json({ success: false, message: 'Contact message not found' });
    }
    res.json({ success: true, message: messages[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update contact message (Owner only)
// @route   PUT /api/contact/:id
// @access  Private (Owner)
exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, owner_reply } = req.body;

    const fields = [];
    const params = [];

    if (status) {
      fields.push('status = ?');
      params.push(status);
    }
    if (owner_reply !== undefined) {
      fields.push('owner_reply = ?');
      params.push(owner_reply);
    }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    if (status === 'replied') {
      fields.push('replied_at = ?');
      params.push(new Date());
    }

    params.push(id);
    const [result] = await pool.query(`UPDATE contact_messages SET ${fields.join(', ')} WHERE id = ?`, params);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Contact message not found' });
    }

    await logActivity(req.user.id, 'CONTACT_UPDATED', 'contact_messages', id, `Updated contact ID: ${id}`, req.ip);

    res.json({ success: true, message: 'Contact message updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete contact message (Owner only)
// @route   DELETE /api/contact/:id
// @access  Private (Owner)
exports.deleteContact = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Contact message not found' });
    }
    res.json({ success: true, message: 'Contact message deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};