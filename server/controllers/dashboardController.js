const Service = require('../models/Service');
const ServiceRequest = require('../models/ServiceRequest');
const Blog = require('../models/Blog');
const ContactMessage = require('../models/ContactMessage');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get dashboard statistics (counts and lists of recent requests/messages)
// @route   GET /api/admin/dashboard
// @access  Private (Admin Session)
const getDashboardStats = asyncHandler(async (req, res) => {
  // Execute database counts in parallel for optimal performance
  const [
    totalServices,
    totalRequests,
    pendingRequests,
    processingRequests,
    completedRequests,
    totalBlogs,
    newContactMessages,
    recentRequests,
    recentMessages
  ] = await Promise.all([
    Service.countDocuments(),
    ServiceRequest.countDocuments(),
    ServiceRequest.countDocuments({ status: 'pending' }),
    ServiceRequest.countDocuments({ status: 'processing' }),
    ServiceRequest.countDocuments({ status: 'completed' }),
    Blog.countDocuments(),
    ContactMessage.countDocuments({ status: 'new' }),
    
    // Fetch last 5 service requests (populated with service details)
    ServiceRequest.find()
      .populate('service', 'name category')
      .sort({ createdAt: -1 })
      .limit(5),
      
    // Fetch last 5 contact messages
    ContactMessage.find()
      .sort({ createdAt: -1 })
      .limit(5)
  ]);

  res.status(200).json({
    success: true,
    message: 'Dashboard operational statistics retrieved.',
    data: {
      stats: {
        totalServices,
        totalRequests,
        pendingRequests,
        processingRequests,
        completedRequests,
        totalBlogs,
        newContactMessages
      },
      recentRequests,
      recentMessages
    }
  });
});

module.exports = {
  getDashboardStats,
};
