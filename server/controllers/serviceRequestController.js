const ServiceRequest = require('../models/ServiceRequest');
const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

// @desc    Create a new service request (Public Visitor)
// @route   POST /api/service-requests
// @access  Public (No credentials required)
const createServiceRequest = asyncHandler(async (req, res) => {
  const { service, name, email, phone, message } = req.body;

  // Basic validation checks
  if (!service || !name || !email || !phone) {
    throw new ApiError(400, 'Please enter all required customer information (service, name, email, phone).');
  }

  // Validate reference database ObjectId format
  if (!mongoose.Types.ObjectId.isValid(service)) {
    throw new ApiError(400, 'Invalid Service ID parameter.');
  }

  // Verify that the requested service catalog item exists
  const serviceExists = await Service.findOne({ _id: service, isActive: true });
  if (!serviceExists) {
    throw new ApiError(404, 'The requested service catalog item is not active or could not be found.');
  }

  // Create the request document (pre-save schema middleware will automatically record initial statusHistory)
  const newRequest = new ServiceRequest({
    service,
    name,
    email,
    phone,
    message,
    status: 'pending'
  });

  await newRequest.save();

  res.status(201).json({
    success: true,
    message: 'Your property ease service request has been submitted. An expert advisor will contact you shortly.',
    data: newRequest
  });
});

// @desc    Retrieve all service requests (Admin Dashboard logs list)
// @route   GET /api/admin/service-requests
// @access  Private (Admin Session)
const getAdminServiceRequests = asyncHandler(async (req, res) => {
  const { search, status, sort } = req.query;

  // Build filter query object
  const query = {};

  // Apply status selector filter
  if (status) {
    query.status = status;
  }

  // Apply case-insensitive regex search on customer name
  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }

  // Apply sorting options (default to newest first)
  let sortQuery = { createdAt: -1 };
  if (sort === 'oldest') {
    sortQuery = { createdAt: 1 };
  }

  // Fetch from database, populating the service reference details
  const requests = await ServiceRequest.find(query)
    .populate('service', 'name category slug')
    .sort(sortQuery);

  res.status(200).json({
    success: true,
    message: 'Operational service requests logs fetched successfully.',
    data: requests
  });
});

// @desc    Retrieve single service request details
// @route   GET /api/admin/service-requests/:id
// @access  Private (Admin Session)
const getAdminServiceRequestById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId format
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Service Request ID format.');
  }

  // Find request and populate service catalog parameters
  const request = await ServiceRequest.findById(id).populate(
    'service', 
    'name category originalPrice discountedPrice requiredDocuments estimatedProcessingTime'
  );

  if (!request) {
    throw new ApiError(404, 'Service request record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Service request details retrieved.',
    data: request
  });
});

// @desc    Update request status state (e.g. from contacted to processing)
// @route   PATCH /api/admin/service-requests/:id/status
// @access  Private (Admin Session)
const updateRequestStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    throw new ApiError(400, 'Please enter status value.');
  }

  const validStatuses = ['pending', 'contacted', 'documents_received', 'processing', 'completed', 'cancelled'];
  if (!validStatuses.includes(status)) {
    throw new ApiError(400, 'Invalid status code state parameter.');
  }

  // Validate ObjectId format
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Service Request ID format.');
  }

  const request = await ServiceRequest.findById(id);
  if (!request) {
    throw new ApiError(404, 'Service request record not found.');
  }

  // Write new status. Save triggers pre-save schema middleware to append status history
  request.status = status;
  await request.save();

  res.status(200).json({
    success: true,
    message: `Service request status transitioned to '${status}' successfully.`,
    data: request
  });
});

// @desc    Update internal administrative notes
// @route   PATCH /api/admin/service-requests/:id/notes
// @access  Private (Admin Session)
const updateRequestNotes = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { adminNotes } = req.body;

  if (adminNotes === undefined) {
    throw new ApiError(400, 'Please enter admin notes parameter.');
  }

  // Validate ObjectId format
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Service Request ID format.');
  }

  // Update notes text directly
  const request = await ServiceRequest.findByIdAndUpdate(
    id,
    { adminNotes },
    { new: true, runValidators: true }
  ).populate('service', 'name category');

  if (!request) {
    throw new ApiError(404, 'Service request record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Administrative notes written successfully.',
    data: request
  });
});

module.exports = {
  createServiceRequest,
  getAdminServiceRequests,
  getAdminServiceRequestById,
  updateRequestStatus,
  updateRequestNotes,
};
