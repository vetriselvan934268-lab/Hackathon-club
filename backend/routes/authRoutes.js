const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  registerOwner,
  login,
  getMe,
  logout,
  activate,
  changePassword
} = require('../controllers/authController');

router.post('/register-owner', registerOwner);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);
router.post('/activate', activate);
router.put('/change-password', protect, changePassword);

module.exports = router;