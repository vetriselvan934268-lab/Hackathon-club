const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminMiddleware } = require('../middleware/adminMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const {
  getProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

router.get('/', getProjects);
router.post('/', protect, adminMiddleware, upload.single('image'), createProject);
router.get('/:id', getProject);
router.put('/:id', protect, adminMiddleware, upload.single('image'), updateProject);
router.delete('/:id', protect, adminMiddleware, deleteProject);

module.exports = router;