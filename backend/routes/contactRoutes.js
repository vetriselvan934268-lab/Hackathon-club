const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminMiddleware } = require('../middleware/adminMiddleware');
const {
  createContact,
  getContacts,
  getContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');

router.post('/', createContact);
router.get('/', protect, adminMiddleware, getContacts);
router.get('/:id', protect, adminMiddleware, getContact);
router.put('/:id', protect, adminMiddleware, updateContact);
router.delete('/:id', protect, adminMiddleware, deleteContact);

module.exports = router;