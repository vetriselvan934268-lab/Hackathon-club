const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminMiddleware } = require('../middleware/adminMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const {
  getAnnouncements,
  createAnnouncement,
  getAnnouncement,
  updateAnnouncement,
  deleteAnnouncement
} = require('../controllers/postController');

router.get('/', getAnnouncements);
router.post('/', protect, adminMiddleware, upload.single('image'), createAnnouncement);
router.get('/:id', getAnnouncement);
router.put('/:id', protect, adminMiddleware, upload.single('image'), updateAnnouncement);
router.delete('/:id', protect, adminMiddleware, deleteAnnouncement);

module.exports = router;