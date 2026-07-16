const express = require('express');
const router = express.Router();
const { 
  getFaqs,
  getAdminFaqs,
  createFaq,
  updateFaq,
  deleteFaq
} = require('../controllers/faqController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public visitor routes
router.get('/faqs', getFaqs);

// Protected Admin CRUD routes (Requires valid protectAdmin JWT cookie validation)
router.get('/admin/faqs', protectAdmin, getAdminFaqs);
router.post('/admin/faqs', protectAdmin, createFaq);
router.patch('/admin/faqs/:id', protectAdmin, updateFaq);
router.delete('/admin/faqs/:id', protectAdmin, deleteFaq);

module.exports = router;
