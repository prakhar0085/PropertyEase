const express = require('express');
const router = express.Router();
const { 
  createContactMessage,
  getAdminContactMessages,
  resolveContactMessage
} = require('../controllers/contactController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public visitor routes
router.post('/contact', createContactMessage);

// Protected Admin CRUD routes (Requires valid protectAdmin JWT cookie validation)
router.get('/admin/contact-messages', protectAdmin, getAdminContactMessages);
router.patch('/admin/contact-messages/:id/resolve', protectAdmin, resolveContactMessage);

module.exports = router;
