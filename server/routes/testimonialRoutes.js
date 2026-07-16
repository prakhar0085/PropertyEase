const express = require('express');
const router = express.Router();
const { 
  getTestimonials,
  getAdminTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} = require('../controllers/testimonialController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public visitor routes
router.get('/testimonials', getTestimonials);

// Protected Admin CRUD routes (Requires valid protectAdmin JWT cookie validation)
router.get('/admin/testimonials', protectAdmin, getAdminTestimonials);
router.post('/admin/testimonials', protectAdmin, createTestimonial);
router.patch('/admin/testimonials/:id', protectAdmin, updateTestimonial);
router.delete('/admin/testimonials/:id', protectAdmin, deleteTestimonial);

module.exports = router;
