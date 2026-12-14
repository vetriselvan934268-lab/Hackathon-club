const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminMiddleware } = require('../middleware/adminMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const {
  getEvents,
  createEvent,
  getEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');

router.get('/', getEvents);
router.post('/', protect, adminMiddleware, upload.single('banner'), createEvent);
router.get('/:id', getEvent);
router.put('/:id', protect, adminMiddleware, upload.single('banner'), updateEvent);
router.delete('/:id', protect, adminMiddleware, deleteEvent);

module.exports = router;