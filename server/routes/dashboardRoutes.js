const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Protected dashboard routes
router.get('/admin/dashboard', protectAdmin, getDashboardStats);

module.exports = router;
