/**
 * Registration Controller
 * Handles event registrations with seat management
 */
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @desc    Register user for an event
 * @route   POST /api/registrations
 * @access  Private
 */
exports.registerForEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.body;
  const userId = req.user.id;

  // Validate event exists
  const event = await Event.findById(eventId);
  if (!event) {
    return res.status(404).json({
      success: false,
      message: 'Event not found'
    });
  }

  // Check if event is in the past
  if (new Date(event.date) < new Date().setHours(0, 0, 0, 0)) {
    return res.status(400).json({
      success: false,
      message: 'Cannot register for past events'
    });
  }

  // Check if event is full
  if (event.availableSeats <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Event is fully booked'
    });
  }

  // Check for existing registration
  const existingRegistration = await Registration.findOne({
    userId,
    eventId,
    status: 'Registered'
  });

  if (existingRegistration) {
    return res.status(409).json({
      success: false,
      message: 'You are already registered for this event'
    });
  }

  // Create registration
  const registration = await Registration.create({
    userId,
    eventId,
    status: 'Registered'
  });

  // Reduce available seats
  event.availableSeats -= 1;
  await event.save();

  // Populate and return
  const populatedRegistration = await Registration.findById(registration._id)
    .populate('eventId', 'title date time location image category')
    .populate('userId', 'name email');

  res.status(201).json({
    success: true,
    message: 'Successfully registered for the event',
    data: populatedRegistration
  });
});

/**
 * @desc    Get current user's registrations
 * @route   GET /api/registrations/my
 * @access  Private
 */
exports.getMyRegistrations = asyncHandler(async (req, res) => {
  const registrations = await Registration.find({
    userId: req.user.id,
    status: 'Registered'
  })
    .populate('eventId', 'title date time location image category organizer')
    .populate('userId', 'name email')
    .sort({ registrationDate: -1 });

  res.status(200).json({
    success: true,
    count: registrations.length,
    data: registrations
  });
});

/**
 * @desc    Cancel a registration
 * @route   DELETE /api/registrations/:id
 * @access  Private
 */
exports.cancelRegistration = asyncHandler(async (req, res) => {
  const registration = await Registration.findOne({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!registration) {
    return res.status(404).json({
      success: false,
      message: 'Registration not found'
    });
  }

  if (registration.status === 'Cancelled') {
    return res.status(400).json({
      success: false,
      message: 'Registration is already cancelled'
    });
  }

  // Update registration status
  registration.status = 'Cancelled';
  registration.cancellationDate = new Date();
  await registration.save();

  // Increase available seats
  const event = await Event.findById(registration.eventId);
  if (event && event.availableSeats < event.capacity) {
    event.availableSeats += 1;
    await event.save();
  }

  res.status(200).json({
    success: true,
    message: 'Registration cancelled successfully',
    data: registration
  });
});

/**
 * @desc    Get all registrations (Admin only)
 * @route   GET /api/registrations
 * @access  Private/Admin
 */
exports.getAllRegistrations = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status } = req.query;

  const query = {};
  if (status) query.status = status;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const registrations = await Registration.find(query)
    .populate('eventId', 'title date location category')
    .populate('userId', 'name email')
    .sort({ registrationDate: -1 })
    .skip(skip)
    .limit(limitNum);

  const total = await Registration.countDocuments(query);

  res.status(200).json({
    success: true,
    count: registrations.length,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: registrations
  });
});

/**
 * @desc    Get dashboard statistics (Admin only)
 * @route   GET /api/registrations/stats
 * @access  Private/Admin
 */
exports.getStats = asyncHandler(async (req, res) => {
  const totalEvents = await Event.countDocuments();
  const totalUsers = await (await import('../models/User.js')).default.countDocuments();
  const totalRegistrations = await Registration.countDocuments({ status: 'Registered' });
  const totalCancelled = await Registration.countDocuments({ status: 'Cancelled' });

  // Events by category
  const eventsByCategory = await Event.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } }
  ]);

  // Recent registrations (last 7 days)
  const lastWeek = new Date();
  lastWeek.setDate(lastWeek.getDate() - 7);

  const recentRegistrations = await Registration.countDocuments({
    registrationDate: { $gte: lastWeek },
    status: 'Registered'
  });

  // Upcoming events count
  const upcomingEvents = await Event.countDocuments({
    date: { $gte: new Date() }
  });

  res.status(200).json({
    success: true,
    data: {
      totalEvents,
      totalUsers,
      totalRegistrations,
      totalCancelled,
      recentRegistrations,
      upcomingEvents,
      eventsByCategory
    }
  });
});