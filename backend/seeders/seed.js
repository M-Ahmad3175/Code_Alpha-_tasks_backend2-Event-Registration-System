/**
 * Database Seeder
 * Populates database with sample data for testing
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const connectDB = require('../config/db');

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user'
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'user123',
    role: 'user'
  },
  {
    name: 'Mike Johnson',
    email: 'mike@example.com',
    password: 'user123',
    role: 'user'
  }
];

const events = [
  {
    title: 'Tech Conference 2026',
    description: 'Join us for the biggest technology conference of the year. Featuring keynote speeches from industry leaders, hands-on workshops, and networking opportunities. Topics include AI, blockchain, cloud computing, and more.',
    date: new Date('2026-07-15'),
    time: '09:00',
    location: 'Convention Center, San Francisco',
    organizer: 'TechCorp Inc.',
    capacity: 500,
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'
  },
  {
    title: 'Startup Pitch Night',
    description: 'Watch innovative startups pitch their ideas to a panel of investors. Network with entrepreneurs, investors, and industry professionals. Free refreshments and swag bags included.',
    date: new Date('2026-07-20'),
    time: '18:00',
    location: 'Innovation Hub, New York',
    organizer: 'Venture Capital Partners',
    capacity: 150,
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80'
  },
  {
    title: 'Summer Music Festival',
    description: 'Three days of incredible music featuring top artists from around the world. Multiple stages, food vendors, art installations, and camping options available.',
    date: new Date('2026-08-05'),
    time: '14:00',
    location: 'Central Park, Austin',
    organizer: 'Live Nation Events',
    capacity: 10000,
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80'
  },
  {
    title: 'Marathon 2026',
    description: 'Annual city marathon open to runners of all levels. Full marathon, half marathon, and 5K options available. Medals for all finishers. Post-race party with food and drinks.',
    date: new Date('2026-08-12'),
    time: '06:00',
    location: 'Downtown Chicago',
    organizer: 'Chicago Running Club',
    capacity: 5000,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&q=80'
  },
  {
    title: 'Modern Art Exhibition',
    description: 'Explore contemporary artworks from emerging and established artists. Interactive installations, guided tours, and artist talks throughout the exhibition period.',
    date: new Date('2026-07-25'),
    time: '10:00',
    location: 'Metropolitan Museum, Boston',
    organizer: 'Boston Art Foundation',
    capacity: 300,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80'
  },
  {
    title: 'Food & Wine Festival',
    description: 'Taste dishes from top chefs and sample wines from around the world. Cooking demonstrations, wine pairing workshops, and live entertainment.',
    date: new Date('2026-09-01'),
    time: '11:00',
    location: 'Waterfront Park, Seattle',
    organizer: 'Culinary Arts Society',
    capacity: 800,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80'
  },
  {
    title: 'Web Development Workshop',
    description: 'Intensive hands-on workshop covering React, Node.js, and modern web development practices. Bring your laptop and build a full-stack application.',
    date: new Date('2026-07-30'),
    time: '09:00',
    location: 'Tech Campus, Denver',
    organizer: 'Code Academy',
    capacity: 50,
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'
  },
  {
    title: 'Wellness Retreat',
    description: 'A day of relaxation and rejuvenation. Yoga sessions, meditation workshops, healthy cooking classes, and spa treatments. All meals included.',
    date: new Date('2026-08-20'),
    time: '08:00',
    location: 'Mountain Resort, Colorado',
    organizer: 'Mindful Living Co.',
    capacity: 100,
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80'
  },
  {
    title: 'Networking Mixer',
    description: 'Connect with professionals from various industries. Elevator pitch practice, business card exchange, and structured networking activities.',
    date: new Date('2026-07-18'),
    time: '17:30',
    location: 'Rooftop Lounge, Miami',
    organizer: 'Business Network Group',
    capacity: 200,
    category: 'Networking',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80'
  },
  {
    title: 'AI & Machine Learning Summit',
    description: 'Deep dive into artificial intelligence and machine learning. Technical talks, research presentations, and hands-on labs with the latest frameworks.',
    date: new Date('2026-09-15'),
    time: '09:00',
    location: 'Tech Center, Palo Alto',
    organizer: 'AI Research Institute',
    capacity: 400,
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany();
    await Event.deleteMany();
    await Registration.deleteMany();

    // Insert users
    console.log('👤 Creating users...');
    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Insert events
    console.log('📅 Creating events...');
    const createdEvents = await Event.insertMany(events);
    console.log(`✅ Created ${createdEvents.length} events`);

    // Create some sample registrations
    console.log('📝 Creating sample registrations...');
    const sampleRegistrations = [
      { userId: createdUsers[1]._id, eventId: createdEvents[0]._id, status: 'Registered' },
      { userId: createdUsers[1]._id, eventId: createdEvents[2]._id, status: 'Registered' },
      { userId: createdUsers[2]._id, eventId: createdEvents[0]._id, status: 'Registered' },
      { userId: createdUsers[2]._id, eventId: createdEvents[4]._id, status: 'Registered' },
      { userId: createdUsers[3]._id, eventId: createdEvents[1]._id, status: 'Registered' },
      { userId: createdUsers[3]._id, eventId: createdEvents[3]._id, status: 'Registered' }
    ];

    await Registration.insertMany(sampleRegistrations);
    console.log(`✅ Created ${sampleRegistrations.length} registrations`);

    // Update available seats for events with registrations
    for (const reg of sampleRegistrations) {
      await Event.findByIdAndUpdate(reg.eventId, { $inc: { availableSeats: -1 } });
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📧 Login credentials:');
    console.log('   Admin: admin@example.com / admin123');
    console.log('   User:  john@example.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();