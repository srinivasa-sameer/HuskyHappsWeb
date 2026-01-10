const express = require('express');
const {
  getMe,
  listSavedEvents,
  saveEvent,
  removeSavedEvent,
  listMyRegistrations,
  updateProfile,
  getUserById,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', protect, getMe);
router.patch('/me', protect, updateProfile);
router.get('/me/saved', protect, listSavedEvents);
router.post('/me/saved/:eventId', protect, saveEvent);
router.delete('/me/saved/:eventId', protect, removeSavedEvent);
router.get('/me/registrations', protect, listMyRegistrations);
router.get('/:id', getUserById);

module.exports = router;
