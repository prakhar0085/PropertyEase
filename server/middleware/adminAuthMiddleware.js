const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const protectAdmin = asyncHandler(async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    throw new ApiError(401, 'Authentication failed. Administrative token is missing.');
  }

  try {
    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Retrieve Admin (excluding password)
    const admin = await Admin.findById(decoded.id);
    
    if (!admin || admin.role !== 'admin') {
      throw new ApiError(401, 'Authentication failed. Administrative profile not found.');
    }

    // Attach admin info to request
    req.admin = admin;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      throw new ApiError(401, 'Authentication failed. Invalid token.');
    }
    if (error.name === 'TokenExpiredError') {
      throw new ApiError(401, 'Authentication failed. Token has expired.');
    }
    throw error;
  }
});

module.exports = { protectAdmin };
