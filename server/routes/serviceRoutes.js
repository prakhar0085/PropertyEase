const express = require('express');
const router = express.Router();
const { 
  getServices, 
  getServiceBySlug,
  getAdminServices,
  getAdminServiceById,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public catalog routes
router.get('/services', getServices);
router.get('/services/:slug', getServiceBySlug);

// Private Admin catalog CRUD routes (Requires valid protectAdmin JWT cookie validation)
router.get('/admin/services', protectAdmin, getAdminServices);
router.get('/admin/services/:id', protectAdmin, getAdminServiceById);
router.post('/admin/services', protectAdmin, createService);
router.patch('/admin/services/:id', protectAdmin, updateService);
router.delete('/admin/services/:id', protectAdmin, deleteService);

module.exports = router;
