/**
 * Registration Model
 * Links users to events with status tracking
 */
const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true
  },
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: [true, 'Event ID is required'],
    index: true
  },
  registrationDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Registered', 'Cancelled', 'Attended'],
    default: 'Registered'
  },
  cancellationDate: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate active registrations
registrationSchema.index({ userId: 1, eventId: 1, status: 1 }, { unique: true });

// Pre-save validation: check for duplicate active registration
registrationSchema.pre('save', async function(next) {
  if (this.isNew && this.status === 'Registered') {
    const existing = await this.constructor.findOne({
      userId: this.userId,
      eventId: this.eventId,
      status: 'Registered'
    });

    if (existing) {
      const error = new Error('You are already registered for this event');
      error.statusCode = 409;
      return next(error);
    }
  }
  next();
});

// Static method to check if user is registered for event
registrationSchema.statics.isUserRegistered = async function(userId, eventId) {
  const registration = await this.findOne({
    userId,
    eventId,
    status: 'Registered'
  });
  return !!registration;
};

module.exports = mongoose.model('Registration', registrationSchema);