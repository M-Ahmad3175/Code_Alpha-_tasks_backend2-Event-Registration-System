/**
 * Event Controller
 * Handles CRUD operations for events with admin controls
 */
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @desc    Get all events with filtering, search, and pagination
 * @route   GET /api/events
 * @access  Public
 */
exports.getEvents = asyncHandler(async (req, res) => {
  const { 
    search, 
    category, 
    page = 1, 
    limit = 10, 
    sortBy = 'date',
    order = 'asc'
  } = req.query;

  // Build query
  const query = {};

  // Search by title or description
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  // Filter by category
  if (category && category !== 'All') {
    query.category = category;
  }

  // Only show future events (optional - can be removed to show all)
  query.date = { $gte: new Date().setHours(0, 0, 0, 0) };

  // Pagination
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  // Sorting
  const sortOrder = order === 'desc' ? -1 : 1;
  const sortOptions = {};
  sortOptions[sortBy] = sortOrder;

  // Execute query
  const events = await Event.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(limitNum)
    .lean();

  // Get total count for pagination
  const total = await Event.countDocuments(query);

  res.status(200).json({
    success: true,
    count: events.length,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: events
  });
});

/**
 * @desc    Get single event by ID
 * @route   GET /api/events/:id
 * @access  Public
 */
exports.getEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id)
    .populate({
      path: 'registrations',
      populate: {
        path: 'userId',
        select: 'name email'
      }
    });

  if (!event) {
    return res.status(404).json({
      success: false,
      message: 'Event not found'
    });
  }

  res.status(200).json({
    success: true,
    data: event
  });
});

/**
 * @desc    Create new event (Admin only)
 * @route   POST /api/events
 * @access  Private/Admin
 */
exports.createEvent = asyncHandler(async (req, res) => {
  const event = await Event.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Event created successfully',
    data: event
  });
});

/**
 * @desc    Update event (Admin only)
 * @route   PUT /api/events/:id
 * @access  Private/Admin
 */
exports.updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!event) {
    return res.status(404).json({
      success: false,
      message: 'Event not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Event updated successfully',
    data: event
  });
});

/**
 * @desc    Delete event (Admin only)
 * @route   DELETE /api/events/:id
 * @access  Private/Admin
 */
exports.deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return res.status(404).json({
      success: false,
      message: 'Event not found'
    });
  }

  // Delete all registrations for this event
  await Registration.deleteMany({ eventId: req.params.id });

  // Delete the event
  await Event.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Event and associated registrations deleted successfully'
  });
});

/**
 * @desc    Get event categories
 * @route   GET /api/events/categories
 * @access  Public
 */
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Event.distinct('category');

  res.status(200).json({
    success: true,
    data: categories
  });
});