const express = require('express');
const {
  createRegistration,
  listRegistrations,
  updateRegistration,
} = require('../controllers/registrationController');
const { protect, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/:id/registrations', protect, createRegistration);
router.get('/', protect, requireRole('creator', 'admin'), listRegistrations);
router.patch('/:id', protect, requireRole('creator', 'admin'), updateRegistration);

module.exports = router;
