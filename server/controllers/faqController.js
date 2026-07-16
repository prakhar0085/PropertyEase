const FAQ = require('../models/FAQ');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

// @desc    Get all active FAQs (sorted by displayOrder)
// @route   GET /api/faqs
// @access  Public
const getFaqs = asyncHandler(async (req, res) => {
  const faqs = await FAQ.find({ isActive: true }).sort({ displayOrder: 1 });

  res.status(200).json({
    success: true,
    message: 'Active FAQs retrieved successfully.',
    data: faqs
  });
});

// @desc    Get all FAQs (Admin dashboard grid)
// @route   GET /api/admin/faqs
// @access  Private (Admin Session)
const getAdminFaqs = asyncHandler(async (req, res) => {
  const faqs = await FAQ.find().sort({ displayOrder: 1 });

  res.status(200).json({
    success: true,
    message: 'All FAQs records retrieved.',
    data: faqs
  });
});

// @desc    Create a new FAQ record
// @route   POST /api/admin/faqs
// @access  Private (Admin Session)
const createFaq = asyncHandler(async (req, res) => {
  const { question, answer, category, displayOrder, isActive } = req.body;

  if (!question || !answer || !category || displayOrder === undefined) {
    throw new ApiError(400, 'Please enter question, answer, category, and displayOrder fields.');
  }

  const orderNum = parseInt(displayOrder, 10);
  if (isNaN(orderNum)) {
    throw new ApiError(400, 'Display order must be an integer number.');
  }

  const newFaq = new FAQ({
    question,
    answer,
    category,
    displayOrder: orderNum,
    isActive: isActive === undefined ? true : !!isActive
  });

  await newFaq.save();

  res.status(201).json({
    success: true,
    message: 'New FAQ record created successfully.',
    data: newFaq
  });
});

// @desc    Modify an existing FAQ record
// @route   PATCH /api/admin/faqs/:id
// @access  Private (Admin Session)
const updateFaq = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid FAQ ID format.');
  }

  const faq = await FAQ.findById(id);
  if (!faq) {
    throw new ApiError(404, 'FAQ record not found.');
  }

  if (req.body.displayOrder !== undefined) {
    const orderNum = parseInt(req.body.displayOrder, 10);
    if (isNaN(orderNum)) {
      throw new ApiError(400, 'Display order must be an integer number.');
    }
    req.body.displayOrder = orderNum;
  }

  const updatedFaq = await FAQ.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'FAQ record updated successfully.',
    data: updatedFaq
  });
});

// @desc    Delete an FAQ record
// @route   DELETE /api/admin/faqs/:id
// @access  Private (Admin Session)
const deleteFaq = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid FAQ ID format.');
  }

  const faq = await FAQ.findByIdAndDelete(id);
  if (!faq) {
    throw new ApiError(404, 'FAQ record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'FAQ deleted successfully.'
  });
});

module.exports = {
  getFaqs,
  getAdminFaqs,
  createFaq,
  updateFaq,
  deleteFaq
};
