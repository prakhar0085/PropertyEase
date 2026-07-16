const ContactMessage = require('../models/ContactMessage');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

// @desc    Submit a new contact message (Public Visitor)
// @route   POST /api/contact
// @access  Public
const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Basic validation checks
  if (!name || !email || !phone || !subject || !message) {
    throw new ApiError(400, 'Please enter all required fields (name, email, phone, subject, message).');
  }

  // Create message document (defaults status to 'new')
  const newMessage = new ContactMessage({
    name,
    email,
    phone,
    subject,
    message,
    status: 'new'
  });

  await newMessage.save();

  res.status(201).json({
    success: true,
    message: 'Your inquiry has been submitted. Our legal advisory team will contact you shortly.',
    data: newMessage
  });
});

// @desc    Get all contact messages (Admin only)
// @route   GET /api/admin/contact-messages
// @access  Private (Admin Session)
const getAdminContactMessages = asyncHandler(async (req, res) => {
  const { search, status } = req.query;

  // Build query filter
  const query = {};

  // Filter by status (e.g. 'new', 'resolved')
  if (status) {
    query.status = status;
  }

  // Search filter (on client name, email or phone)
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
      { subject: { $regex: search, $options: 'i' } }
    ];
  }

  // Fetch newest messages first
  const messages = await ContactMessage.find(query).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: 'Contact inquiries retrieved successfully.',
    data: messages
  });
});

// @desc    Mark a contact message as resolved
// @route   PATCH /api/admin/contact-messages/:id/resolve
// @access  Private (Admin Session)
const resolveContactMessage = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Message ID format.');
  }

  const message = await ContactMessage.findById(id);
  if (!message) {
    throw new ApiError(404, 'Contact message record not found.');
  }

  // Mark status as resolved
  message.status = 'resolved';
  await message.save();

  res.status(200).json({
    success: true,
    message: 'Inquiry marked as resolved successfully.',
    data: message
  });
});

module.exports = {
  createContactMessage,
  getAdminContactMessages,
  resolveContactMessage
};
