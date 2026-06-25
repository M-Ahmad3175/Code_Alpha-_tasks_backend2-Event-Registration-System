/**
 * Event Routes
 * Event CRUD operations with admin protection
 */
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getCategories
} = require('../controllers/eventController');
const { protect, adminOnly, optionalAuth } = require('../middleware/auth');

// Event validation
const eventValidation = [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be 3-100 characters'),
  body('description').trim().isLength({ min: 10, max: 2000 }).withMessage('Description must be 10-2000 characters'),
  body('date').isISO8601().withMessage('Please provide a valid date'),
  body('time').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Time must be in HH:MM format'),
  body('location').trim().isLength({ min: 3 }).withMessage('Location is required'),
  body('organizer').trim().notEmpty().withMessage('Organizer is required'),
  body('capacity').isInt({ min: 1, max: 10000 }).withMessage('Capacity must be between 1 and 10,000'),
  body('category').isIn(['Technology', 'Business', 'Music', 'Sports', 'Art', 'Food', 'Education', 'Health', 'Networking', 'Other'])
    .withMessage('Please select a valid category')
];

// Public routes
router.get('/', getEvents);
router.get('/categories', getCategories);
router.get('/:id', getEvent);

// Admin-only routes
router.post('/', protect, adminOnly, eventValidation, createEvent);
router.put('/:id', protect, adminOnly, eventValidation, updateEvent);
router.delete('/:id', protect, adminOnly, deleteEvent);

module.exports = router;