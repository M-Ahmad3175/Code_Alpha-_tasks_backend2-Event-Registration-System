/**
 * Registration Routes
 * Event registration management
 */
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getAllRegistrations,
  getStats
} = require('../controllers/registrationController');
const { protect, adminOnly } = require('../middleware/auth');

// Validation
const registerValidation = [
  body('eventId').isMongoId().withMessage('Valid event ID is required')
];

// User routes
router.post('/', protect, registerValidation, registerForEvent);
router.get('/my', protect, getMyRegistrations);
router.delete('/:id', protect, cancelRegistration);

// Admin routes
router.get('/', protect, adminOnly, getAllRegistrations);
router.get('/stats/dashboard', protect, adminOnly, getStats);

module.exports = router;