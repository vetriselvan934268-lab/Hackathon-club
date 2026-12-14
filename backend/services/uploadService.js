const path = require('path');

const ALLOWED_TYPES = /jpeg|jpg|png|gif|webp|svg/;
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

const validateFile = (file) => {
  const extname = ALLOWED_TYPES.test(path.extname(file.originalname).toLowerCase());
  const mimetype = ALLOWED_TYPES.test(file.mimetype);

  if (!extname || !mimetype) {
    throw new Error('Only image files are allowed (jpeg, jpg, png, gif, webp, svg)');
  }

  if (file.size > MAX_SIZE) {
    throw new Error('File size must not exceed 5MB');
  }

  return true;
};

module.exports = { validateFile, ALLOWED_TYPES, MAX_SIZE };