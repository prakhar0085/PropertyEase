const express = require('express');
const router = express.Router();
const { 
  createServiceRequest,
  getAdminServiceRequests,
  getAdminServiceRequestById,
  updateRequestStatus,
  updateRequestNotes
} = require('../controllers/serviceRequestController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public visitor routes
router.post('/service-requests', createServiceRequest);

// Administrative protected routes (Requires valid protectAdmin JWT cookie validation)
router.get('/admin/service-requests', protectAdmin, getAdminServiceRequests);
router.get('/admin/service-requests/:id', protectAdmin, getAdminServiceRequestById);
router.patch('/admin/service-requests/:id/status', protectAdmin, updateRequestStatus);
router.patch('/admin/service-requests/:id/notes', protectAdmin, updateRequestNotes);

module.exports = router;
