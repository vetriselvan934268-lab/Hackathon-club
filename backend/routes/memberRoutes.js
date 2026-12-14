const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminMiddleware } = require('../middleware/adminMiddleware');
const {
  getMembers,
  addMember,
  updateMember,
  deleteMember,
  getMemberProfile,
  updateOwnProfile
} = require('../controllers/memberController');

router.get('/', protect, getMembers);
router.post('/', protect, adminMiddleware, addMember);
router.put('/:id', protect, adminMiddleware, updateMember);
router.delete('/:id', protect, adminMiddleware, deleteMember);
router.get('/:id/profile', protect, getMemberProfile);
router.put('/profile', protect, updateOwnProfile);

module.exports = router;