const express = require('express');
const router = express.Router();
const { loginAdmin, logoutAdmin, getMe } = require('../controllers/adminAuthController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public route to trigger authentication session
router.post('/login', loginAdmin);

// Private routes protecting administrative endpoints
router.post('/logout', protectAdmin, logoutAdmin);
router.get('/me', protectAdmin, getMe);

module.exports = router;
