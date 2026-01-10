const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

const uploadDir = path.resolve(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '');
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});

const upload = multer({ storage });

router.get('/', listEvents);
router.get('/:id', getEvent);
router.post(
  '/',
  protect,
  requireRole('creator', 'admin'),
  upload.single('coverImageFile'),
  createEvent,
);
router.patch(
  '/:id',
  protect,
  requireRole('creator', 'admin'),
  upload.single('coverImageFile'),
  updateEvent,
);
router.delete('/:id', protect, requireRole('creator', 'admin'), deleteEvent);

module.exports = router;
