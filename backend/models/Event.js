/**
 * Event Model
 * Represents events with capacity management and category support
 */
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    minlength: [10, 'Description must be at least 10 characters'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  date: {
    type: Date,
    required: [true, 'Event date is required'],
    validate: {
      validator: function(value) {
        return value >= new Date().setHours(0, 0, 0, 0);
      },
      message: 'Event date cannot be in the past'
    }
  },
  time: {
    type: String,
    required: [true, 'Event time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide time in HH:MM format']
  },
  location: {
    type: String,
    required: [true, 'Event location is required'],
    trim: true,
    minlength: [3, 'Location must be at least 3 characters']
  },
  organizer: {
    type: String,
    required: [true, 'Organizer name is required'],
    trim: true
  },
  capacity: {
    type: Number,
    required: [true, 'Event capacity is required'],
    min: [1, 'Capacity must be at least 1'],
    max: [10000, 'Capacity cannot exceed 10,000']
  },
  availableSeats: {
    type: Number,
    min: [0, 'Available seats cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Event category is required'],
    enum: {
      values: ['Technology', 'Business', 'Music', 'Sports', 'Art', 'Food', 'Education', 'Health', 'Networking', 'Other'],
      message: 'Please select a valid category'
    }
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
eventSchema.index({ date: 1 });
eventSchema.index({ category: 1 });
eventSchema.index({ title: 'text', description: 'text' }); // Text search

// Virtual for registrations count
eventSchema.virtual('registrationsCount', {
  ref: 'Registration',
  localField: '_id',
  foreignField: 'eventId',
  count: true
});

// Virtual for registered users
eventSchema.virtual('registrations', {
  ref: 'Registration',
  localField: '_id',
  foreignField: 'eventId'
});

// Pre-save middleware to set availableSeats equal to capacity on creation
eventSchema.pre('save', function(next) {
  if (this.isNew) {
    this.availableSeats = this.capacity;
  }
  next();
});

// Check if event is full
eventSchema.methods.isFull = function() {
  return this.availableSeats <= 0;
};

// Reduce available seats
eventSchema.methods.reduceSeat = async function() {
  if (this.availableSeats > 0) {
    this.availableSeats -= 1;
    await this.save();
    return true;
  }
  return false;
};

// Increase available seats
eventSchema.methods.increaseSeat = async function() {
  if (this.availableSeats < this.capacity) {
    this.availableSeats += 1;
    await this.save();
    return true;
  }
  return false;
};

module.exports = mongoose.model('Event', eventSchema);