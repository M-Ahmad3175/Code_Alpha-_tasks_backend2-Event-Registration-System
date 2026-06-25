# 🎉 Event Registration System

A full-stack Event Registration System built with the MERN Stack (MongoDB, Express.js, React.js, Node.js).

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schemas](#database-schemas)
- [API Documentation](#api-documentation)
- [Installation Guide](#installation-guide)
- [Environment Variables](#environment-variables)
- [Deployment Guide](#deployment-guide)
- [Screenshots](#screenshots)
- [License](#license)

## ✨ Features

### User Features
- 🔍 Browse and search events
- 🏷️ Filter events by category
- 📄 View event details
- 📝 Register for events with seat management
- ❌ Cancel registrations
- 📊 View personal registration history
- 🔐 Secure JWT authentication

### Admin Features
- ➕ Create, update, and delete events
- 📈 Dashboard with statistics
- 👥 View all registrations
- 🎫 Manage event capacity
- 📊 Category analytics

### System Features
- 🔒 Password hashing with bcrypt
- 🛡️ Protected routes
- 🎨 Responsive Bootstrap UI
- 🔔 Toast notifications
- 📱 Mobile-friendly design
- ⚡ Loading states
- 🔄 Error handling

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin requests
- **Morgan** - HTTP request logging

### Frontend
- **React 18** - UI library
- **React Router DOM** - Navigation
- **React Bootstrap** - UI components
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Lucide React** - Icons

## 📁 Project Structure

```
event-registration-system/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth operations
│   │   ├── eventController.js # Event CRUD
│   │   └── registrationController.js # Registration logic
│   ├── middleware/
│   │   ├── auth.js            # JWT protection
│   │   ├── errorHandler.js    # Global error handling
│   │   └── asyncHandler.js    # Async wrapper
│   ├── models/
│   │   ├── User.js            # User schema
│   │   ├── Event.js           # Event schema
│   │   └── Registration.js    # Registration schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   ├── eventRoutes.js     # Event endpoints
│   │   └── registrationRoutes.js # Registration endpoints
│   ├── seeders/
│   │   └── seed.js            # Sample data
│   ├── utils/
│   │   └── jwt.js             # JWT utilities
│   ├── .env.example           # Environment template
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── EventCard.js
    │   │   ├── LoadingSpinner.js
    │   │   ├── PrivateRoute.js
    │   │   └── AdminRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── EventDetails.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── MyRegistrations.js
    │   │   ├── AdminDashboard.js
    │   │   ├── CreateEvent.js
    │   │   └── EditEvent.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🗄️ Database Schemas

### User Model
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, validated),
  password: String (required, min 6 chars, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date (default: now)
}
```

### Event Model
```javascript
{
  title: String (required, 3-100 chars),
  description: String (required, 10-2000 chars),
  date: Date (required, must be future),
  time: String (required, HH:MM format),
  location: String (required, min 3 chars),
  organizer: String (required),
  capacity: Number (required, 1-10000),
  availableSeats: Number (auto-set to capacity),
  category: String (enum: 10 categories),
  image: String (default URL),
  createdAt: Date (default: now)
}
```

### Registration Model
```javascript
{
  userId: ObjectId (ref: User, required),
  eventId: ObjectId (ref: Event, required),
  registrationDate: Date (default: now),
  status: String (enum: ['Registered', 'Cancelled', 'Attended'], default: 'Registered'),
  cancellationDate: Date (optional)
}
```

## 📡 API Documentation

### Authentication Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/users/profile` | Get user profile | Private |
| PUT | `/api/users/profile` | Update profile | Private |
| PUT | `/api/users/change-password` | Change password | Private |

### Event Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/events` | Get all events (with filters) | Public |
| GET | `/api/events/categories` | Get all categories | Public |
| GET | `/api/events/:id` | Get single event | Public |
| POST | `/api/events` | Create event | Admin |
| PUT | `/api/events/:id` | Update event | Admin |
| DELETE | `/api/events/:id` | Delete event | Admin |

### Registration Routes
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/registrations` | Register for event | Private |
| GET | `/api/registrations/my` | Get my registrations | Private |
| DELETE | `/api/registrations/:id` | Cancel registration | Private |
| GET | `/api/registrations` | Get all registrations | Admin |
| GET | `/api/registrations/stats/dashboard` | Get dashboard stats | Admin |

### Query Parameters for GET /api/events
- `search` - Search in title/description
- `category` - Filter by category
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Sort field (default: 'date')
- `order` - Sort order: 'asc' or 'desc'

## 🚀 Installation Guide

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Step 1: Clone and Extract
```bash
# Extract the project files
cd event-registration-system
```

### Step 2: Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your credentials
# See Environment Variables section below

# Seed the database (optional)
npm run seed

# Start development server
npm run dev
```

### Step 3: Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm start
```

### Step 4: Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## 🔐 Environment Variables

### Backend `.env`
```env
# MongoDB Connection (Get from MongoDB Atlas)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-registration?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_random_string_min_32_chars
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### Frontend `.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🌐 Deployment Guide

### 1. MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Add your IP to the whitelist (or `0.0.0.0/0` for all)
5. Get your connection string and update `MONGODB_URI`

### 2. Backend Deployment (Render)
1. Go to [Render](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Set all variables from `.env`
5. Deploy!

### 3. Frontend Deployment (Vercel)
1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - **Framework Preset:** Create React App
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
   - **Environment Variable:** `REACT_APP_API_URL=https://your-backend-url.onrender.com/api`
4. Deploy!

### 4. Update CORS
Update `FRONTEND_URL` in your backend environment to match your Vercel URL.

## 👤 Default Login Credentials

After running `npm run seed`:

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@example.com` | `admin123` |
| User | `john@example.com` | `user123` |
| User | `jane@example.com` | `user123` |
| User | `mike@example.com` | `user123` |

## 📸 Screenshots

### Home Page
- Hero section with search
- Event cards with category badges
- Filter chips
- Pagination

### Event Details
- Large event image
- Full event information
- Registration card with seat progress
- Related actions

### Admin Dashboard
- Statistics cards
- Event management table
- Registration list
- Category breakdown

### Authentication
- Clean login/register forms
- Form validation
- Error handling
- Success notifications

## 🎯 Bonus Features (Ready to Implement)

- [ ] **Email Confirmation** - Integrate SendGrid/Nodemailer
- [ ] **Image Uploads** - Add Cloudinary integration
- [ ] **QR Codes** - Generate QR for registrations
- [ ] **Attendance Tracking** - Mark attendees as present
- [ ] **Organizer Auth** - Separate organizer role
- [ ] **Payment Integration** - Stripe for paid events
- [ ] **Reviews & Ratings** - User feedback system
- [ ] **Social Sharing** - Share events on social media

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [React Bootstrap](https://react-bootstrap.github.io/) for UI components
- [Lucide React](https://lucide.dev/) for beautiful icons
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) for database hosting

---

**Built with ❤️ using the MERN Stack**
