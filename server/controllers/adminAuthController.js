const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

// @desc    Admin Login & Cookie Generation
// @route   POST /api/admin/auth/login
// @access  Public (Anyone attempting to authenticate)
const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Basic payload validation
  if (!email || !password) {
    throw new ApiError(400, 'Please enter email and password.');
  }

  // Find admin and select password specifically (since it is default excluded)
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');

  if (!admin) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  // Compare passwords
  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  // Generate JWT and write HTTP-only Cookie
  generateToken(res, admin._id);

  res.status(200).json({
    success: true,
    message: 'Welcome back! Login successful.',
    data: {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    }
  });
});

// @desc    Admin Logout & Cookie Clearance
// @route   POST /api/admin/auth/logout
// @access  Private (Protected Admin session)
const logoutAdmin = asyncHandler(async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully.'
  });
});

// @desc    Retrieve Current Authenticated Admin Identity
// @route   GET /api/admin/auth/me
// @access  Private (Protected Admin session)
const getMe = asyncHandler(async (req, res) => {
  // admin object attached by protectAdmin middleware
  res.status(200).json({
    success: true,
    message: 'Admin session verified.',
    data: {
      _id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    }
  });
});

module.exports = {
  loginAdmin,
  logoutAdmin,
  getMe,
};
