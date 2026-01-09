const express = require('express');
const { listEvents, getEvent, createEvent, updateEvent } = require('../controllers/eventController');
const { protect, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', listEvents);
router.get('/:id', getEvent);
router.post('/', protect, requireRole('creator', 'admin'), createEvent);
router.patch('/:id', protect, requireRole('creator', 'admin'), updateEvent);

module.exports = router;
