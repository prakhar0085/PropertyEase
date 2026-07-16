const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');

// Utility Imports & Middlewares
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const faqRoutes = require('./routes/faqRoutes');
const serviceRequestRoutes = require('./routes/serviceRequestRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const blogRoutes = require('./routes/blogRoutes');
const contactRoutes = require('./routes/contactRoutes');
const errorHandler = require('./middleware/errorMiddleware');

const rateLimit = require('express-rate-limit');

// Load environment variables
dotenv.config();

const app = express();

// Rate Limiter Configurations
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 login requests per window
  message: {
    success: false,
    message: 'Too many login attempts from this IP, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

const submissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 15, // Limit each IP to 15 submissions per hour
  message: {
    success: false,
    message: 'Too many form submissions from this IP, please try again after an hour.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Security Middlewares
app.use(helmet());
app.use(mongoSanitize());

// Apply Rate Limiters
app.use('/api', apiLimiter);
app.use('/api/admin/auth/login', loginLimiter);
app.use('/api/contact', submissionLimiter);
app.use('/api/service-requests', submissionLimiter);

// Request Parsing Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS Configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Basic Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PropertyEase REST API is running and healthy'
  });
});

// Admin Authentication Route Registration
app.use('/api/admin/auth', adminAuthRoutes);

// Public Catalog Services Routes
app.use('/api', serviceRoutes);

// Public Testimonials and FAQs Routes
app.use('/api', testimonialRoutes);
app.use('/api', faqRoutes);

// Public and Admin Service Request Routes
app.use('/api', serviceRequestRoutes);

// Protected Admin Dashboard Routes
app.use('/api', dashboardRoutes);

// Public and Admin Blog Routes
app.use('/api', blogRoutes);

// Public and Admin Contact Routes
app.use('/api', contactRoutes);

// 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

module.exports = app;
