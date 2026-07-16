const Testimonial = require('../models/Testimonial');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

// @desc    Get all active testimonials (Public homepage slider)
// @route   GET /api/testimonials
// @access  Public
const getTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimonial.find({ isActive: true }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: 'Active testimonials retrieved successfully.',
    data: testimonials
  });
});

// @desc    Get all testimonials (Admin dashboard grid)
// @route   GET /api/admin/testimonials
// @access  Private (Admin Session)
const getAdminTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: 'All testimonials records retrieved.',
    data: testimonials
  });
});

// @desc    Create a new client review testimonial
// @route   POST /api/admin/testimonials
// @access  Private (Admin Session)
const createTestimonial = asyncHandler(async (req, res) => {
  const { name, designation, content, rating, isActive } = req.body;

  if (!name || !designation || !content || rating === undefined) {
    throw new ApiError(400, 'Please enter name, designation, rating, and content fields.');
  }

  const ratingNum = parseInt(rating, 10);
  if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    throw new ApiError(400, 'Rating value must be an integer between 1 and 5.');
  }

  const newTestimonial = new Testimonial({
    name,
    designation,
    content,
    rating: ratingNum,
    isActive: isActive === undefined ? true : !!isActive
  });

  await newTestimonial.save();

  res.status(201).json({
    success: true,
    message: 'New client testimonial created successfully.',
    data: newTestimonial
  });
});

// @desc    Modify an existing client review testimonial
// @route   PATCH /api/admin/testimonials/:id
// @access  Private (Admin Session)
const updateTestimonial = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Testimonial ID format.');
  }

  const testimonial = await Testimonial.findById(id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial record not found.');
  }

  if (req.body.rating !== undefined) {
    const ratingNum = parseInt(req.body.rating, 10);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      throw new ApiError(400, 'Rating value must be an integer between 1 and 5.');
    }
    req.body.rating = ratingNum;
  }

  const updatedTestimonial = await Testimonial.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'Client testimonial updated successfully.',
    data: updatedTestimonial
  });
});

// @desc    Delete a client review testimonial
// @route   DELETE /api/admin/testimonials/:id
// @access  Private (Admin Session)
const deleteTestimonial = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Testimonial ID format.');
  }

  const testimonial = await Testimonial.findByIdAndDelete(id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Testimonial deleted successfully.'
  });
});

module.exports = {
  getTestimonials,
  getAdminTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
};
