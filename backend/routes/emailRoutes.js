const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminMiddleware } = require('../middleware/adminMiddleware');
const {
  sendEmail,
  createEmailRequest,
  getEmailRequests,
  updateEmailRequest,
  getEmailLogs
} = require('../controllers/emailController');

router.post('/send', protect, adminMiddleware, sendEmail);
router.post('/request', protect, createEmailRequest);
router.get('/requests', protect, adminMiddleware, getEmailRequests);
router.put('/requests/:id', protect, adminMiddleware, updateEmailRequest);
router.get('/logs', protect, adminMiddleware, getEmailLogs);

module.exports = router;