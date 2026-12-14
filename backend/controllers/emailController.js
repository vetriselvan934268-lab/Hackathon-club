const { pool } = require('../config/database');
const { logActivity } = require('../utils/activityLogger');
const { createNotification } = require('../utils/notificationHelper');
const { sendEmail } = require('../config/email');

// @desc    Send email (Owner only)
// @route   POST /api/email/send
// @access  Private (Owner)
exports.sendEmail = async (req, res) => {
  try {
    const { recipient_email, subject, content, html } = req.body;

    if (!recipient_email || !subject) {
      return res.status(400).json({ success: false, message: 'Recipient email and subject are required' });
    }

    const emailHtml = html || `<p>${content || ''}</p>`;

    const result = await sendEmail({
      to: recipient_email,
      subject,
      html: emailHtml,
      text: content || ''
    });

    await pool.query(
      'INSERT INTO email_logs (recipient_email, subject, status, sent_by) VALUES (?, ?, ?, ?)',
      [recipient_email, subject, result.success ? 'sent' : 'failed', req.user.id]
    );

    await logActivity(req.user.id, 'EMAIL_SENT', 'email_logs', 0, `Email sent to: ${recipient_email}`, req.ip);

    if (result.success) {
      res.json({ success: true, message: 'Email sent successfully', messageId: result.messageId });
    } else {
      res.status(500).json({ success: false, message: 'Failed to send email', error: result.error });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create email request (Member)
// @route   POST /api/email/request
// @access  Private
exports.createEmailRequest = async (req, res) => {
  try {
    const { subject, recipient_email, description, reason, priority } = req.body;

    if (!subject || !recipient_email || !description) {
      return res.status(400).json({ success: false, message: 'Subject, recipient email, and description are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO email_requests (user_id, subject, recipient_email, description, reason, priority, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, subject, recipient_email, description, reason, priority || 'medium', 'pending']
    );

    const [owners] = await pool.query('SELECT id FROM users WHERE role = ? AND is_active = TRUE', ['owner']);
    for (const owner of owners) {
      await createNotification(
        owner.id,
        'New Email Request',
        `A new email request has been submitted by ${req.user.name}`,
        'info',
        `/admin/email-requests/${result.insertId}`
      );
    }

    await logActivity(req.user.id, 'EMAIL_REQUEST_CREATED', 'email_requests', result.insertId, `Email request: ${subject}`, req.ip);

    res.status(201).json({
      success: true,
      message: 'Email request submitted successfully',

// @desc    Get all email requests (Owner only)
// @route   GET /api/email/requests
// @access  Private (Owner)
exports.getEmailRequests = async (req, res) => {
  try {
    const { status, priority } = req.query;
    let query = `SELECT er.*, u.name as requester_name, u.email as requester_email,
      r.name as reviewer_name
      FROM email_requests er
      LEFT JOIN users u ON er.user_id = u.id
      LEFT JOIN users r ON er.reviewed_by = r.id WHERE 1=1`;
    const params = [];

    if (status) {
      query += ' AND er.status = ?';
      params.push(status);
    }
    if (priority) {
      query += ' AND er.priority = ?';
      params.push(priority);
    }

    query += ' ORDER BY er.created_at DESC';
    const [requests] = await pool.query(query, params);
    res.json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update email request (Owner only)
// @route   PUT /api/email/requests/:id
// @access  Private (Owner)
exports.updateEmailRequest = async (req, res) => {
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

    if (fields.length > 0) {
      const now = new Date();
      if (status === 'approved' || status === 'rejected') {
        fields.push('reviewed_by = ?', 'reviewed_at = ?');
        params.push(req.user.id, now);
      }
      if (status === 'sent') {
        fields.push('sent_at = ?');
        params.push(now);
      }

      params.push(id);
      const [result] = await pool.query(`UPDATE email_requests SET ${fields.join(', ')} WHERE id = ?`, params);

      if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Email request not found' });
      }

      const [request] = await pool.query('SELECT user_id FROM email_requests WHERE id = ?', [id]);
      if (request.length > 0) {
        await createNotification(
          request[0].user_id,
          'Email Request Updated',
          `Your email request "${status}"`,
          'info',
          '/email-requests'
        );
      }

      await logActivity(req.user.id, 'EMAIL_REQUEST_UPDATED', 'email_requests', id, `Updated email request ID: ${id} to ${status}`, req.ip);
    }

    res.json({ success: true, message: 'Email request updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get email logs (Owner only)
// @route   GET /api/email/logs
// @access  Private (Owner)
exports.getEmailLogs = async (req, res) => {
  try {
    const [logs] = await pool.query(
      'SELECT el.*, u.name as sender_name FROM email_logs el LEFT JOIN users u ON el.sent_by = u.id ORDER BY el.sent_at DESC LIMIT 100'
    );
    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
      request: { id: result.insertId, subject, status: 'pending' }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};