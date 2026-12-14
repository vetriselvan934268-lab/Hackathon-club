const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { logActivity } = require('../utils/activityLogger');
const { createNotification } = require('../utils/notificationHelper');
const { sendEmail } = require('../config/email');

// @desc    Get all members
// @route   GET /api/members
// @access  Private (Owner + Member)
exports.getMembers = async (req, res) => {
  try {
    const { search, role, is_active } = req.query;
    let query = 'SELECT id, name, email, role, is_active, is_approved, avatar, phone, department, year_of_study, created_at FROM users WHERE 1=1';
    const params = [];

    if (req.user.role !== 'owner') {
      query += ' AND is_active = TRUE';
    }
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR department LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (role) {
      query += ' AND role = ?';
      params.push(role);
    }
    if (is_active !== undefined) {
      query += ' AND is_active = ?';
      params.push(is_active === 'true');
    }

    query += ' ORDER BY created_at DESC';
    const [members] = await pool.query(query, params);
    res.json({ success: true, members });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add new member (Owner only)
// @route   POST /api/members
// @access  Private (Owner)
exports.addMember = async (req, res) => {
  try {
    const { name, email, password, phone, department, year_of_study, role = 'member' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    }
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Member with this email already exists' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role, phone, department, year_of_study, is_active, is_approved, email_verification_token) VALUES (?, ?, ?, ?, ?, ?, ?, FALSE, FALSE, ?)',
      [name, email, hashedPassword, role, phone, department, year_of_study, verificationToken]
    );
    await pool.query('INSERT INTO member_profiles (user_id) VALUES (?)', [result.insertId]);
    const activationUrl = `${process.env.CLIENT_URL}/activate/${verificationToken}`;
    const emailHtml = `<h2>Welcome to Hackathon Club!</h2><p>Hello ${name},</p><p>You have been invited to join the Hackathon Club management platform.</p><p><a href="${activationUrl}" style="background:#6366f1;color:#fff;padding:12px 24px;text-decoration:none;border-radius:6px;">Activate Account</a></p><p>If you did not request this, please ignore this email.</p>`;
    await sendEmail({ to: email, subject: 'Activate Your Hackathon Club Account', html: emailHtml });
    await logActivity(req.user.id, 'MEMBER_ADDED', 'users', result.insertId, `Added member: ${name} (${email})`, req.ip);
    res.status(201).json({ success: true, message: 'Member added successfully. Activation email sent.', member: { id: result.insertId, name, email, role, is_active: false } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }

// @desc    Update member (Owner only)
// @route   PUT /api/members/:id
// @access  Private (Owner)
exports.updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, department, year_of_study, role, is_active, is_approved } = req.body;
    const [member] = await pool.query('SELECT id FROM users WHERE id = ?', [id]);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    await pool.query(
      'UPDATE users SET name = ?, email = ?, phone = ?, department = ?, year_of_study = ?, role = ?, is_active = ?, is_approved = ? WHERE id = ?',
      [name, email, phone, department, year_of_study, role, is_active, is_approved, id]
    );
    await logActivity(req.user.id, 'MEMBER_UPDATED', 'users', id, `Updated member ID: ${id}`, req.ip);
    res.json({ success: true, message: 'Member updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });

// @desc    Delete member (Owner only)
// @route   DELETE /api/members/:id
// @access  Private (Owner)
exports.deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const [member] = await pool.query('SELECT id, role FROM users WHERE id = ?', [id]);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    if (member.role === 'owner') {
      return res.status(403).json({ success: false, message: 'Cannot delete owner account' });
    }
    await pool.query('DELETE FROM users WHERE id = ?', [id]);
    await logActivity(req.user.id, 'MEMBER_DELETED', 'users', id, `Deleted member ID: ${id}`, req.ip);
    res.json({ success: true, message: 'Member deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get member profile
// @route   GET /api/members/:id/profile
// @access  Private
exports.getMemberProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const [user] = await pool.query(
      'SELECT id, name, email, role, is_active, is_approved, avatar, phone, department, year_of_study, created_at FROM users WHERE id = ?',
      [id]
    );
    if (!user) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    const [profile] = await pool.query('SELECT * FROM member_profiles WHERE user_id = ?', [id]);
    res.json({ success: true, member: { ...user, profile: profile[0] || null } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update own profile
// @route   PUT /api/members/profile
// @access  Private
exports.updateOwnProfile = async (req, res) => {
  try {
    const { name, phone, department, year_of_study, bio, skills, github_url, linkedin_url, portfolio_url } = req.body;
    await pool.query(
      'UPDATE users SET name = ?, phone = ?, department = ?, year_of_study = ? WHERE id = ?',
      [name, phone, department, year_of_study, req.user.id]
    );
    await pool.query(
      `INSERT INTO member_profiles (user_id, bio, skills, github_url, linkedin_url, portfolio_url) VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE bio = VALUES(bio), skills = VALUES(skills), github_url = VALUES(github_url), linkedin_url = VALUES(linkedin_url), portfolio_url = VALUES(portfolio_url)`,
      [req.user.id, bio, skills, github_url, linkedin_url, portfolio_url]
    );
    await logActivity(req.user.id, 'PROFILE_UPDATED', 'users', req.user.id, 'Updated own profile', req.ip);
    res.json({ success: true, message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
  }
};
};