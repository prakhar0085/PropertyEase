const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

// Helper to generate URL-safe slugs
const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word characters
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
};

// @desc    Get all active public services (with search, category, sort, pagination)
// @route   GET /api/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
  const { search, category, page = 1, limit = 9, sort } = req.query;

  const query = { isActive: true };

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { shortDescription: { $regex: search, $options: 'i' } },
      { fullDescription: { $regex: search, $options: 'i' } }
    ];
  }

  if (category) {
    query.category = category;
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 9);
  const skipNum = (pageNum - 1) * limitNum;

  let sortQuery = { createdAt: -1 };
  if (sort) {
    switch (sort) {
      case 'price-asc':
        sortQuery = { discountedPrice: 1 };
        break;
      case 'price-desc':
        sortQuery = { discountedPrice: -1 };
        break;
      case 'popular':
        sortQuery = { isPopular: -1, createdAt: -1 };
        break;
      case 'newest':
        sortQuery = { createdAt: -1 };
        break;
      default:
        sortQuery = { createdAt: -1 };
    }
  }

  const totalItems = await Service.countDocuments(query);
  const totalPages = Math.ceil(totalItems / limitNum);

  const services = await Service.find(query)
    .sort(sortQuery)
    .skip(skipNum)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    message: 'Services catalog retrieved successfully.',
    data: services,
    pagination: {
      currentPage: pageNum,
      totalPages,
      totalItems,
      limit: limitNum
    }
  });
});

// @desc    Get single active service detail by unique slug
// @route   GET /api/services/:slug
// @access  Public
const getServiceBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const service = await Service.findOne({ slug, isActive: true });

  if (!service) {
    throw new ApiError(404, `Property service not found with slug: '${slug}'`);
  }

  res.status(200).json({
    success: true,
    message: 'Service details retrieved successfully.',
    data: service
  });
});

// @desc    Get all services including inactive listings (Admin dashboard view)
// @route   GET /api/admin/services
// @access  Private (Admin Session)
const getAdminServices = asyncHandler(async (req, res) => {
  const { search, category, sort } = req.query;

  // Admins check all listings
  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { shortDescription: { $regex: search, $options: 'i' } }
    ];
  }

  if (category && category !== 'All Categories') {
    query.category = category;
  }

  let sortQuery = { createdAt: -1 };
  if (sort) {
    switch (sort) {
      case 'price-asc':
        sortQuery = { discountedPrice: 1 };
        break;
      case 'price-desc':
        sortQuery = { discountedPrice: -1 };
        break;
      case 'popular':
        sortQuery = { isPopular: -1, createdAt: -1 };
        break;
      case 'newest':
        sortQuery = { createdAt: -1 };
        break;
      default:
        sortQuery = { createdAt: -1 };
    }
  }

  const services = await Service.find(query).sort(sortQuery);

  res.status(200).json({
    success: true,
    message: 'All administrative services retrieved successfully.',
    data: services
  });
});

// @desc    Get single service detail by database ID
// @route   GET /api/admin/services/:id
// @access  Private (Admin Session)
const getAdminServiceById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Service ID format.');
  }

  const service = await Service.findById(id);

  if (!service) {
    throw new ApiError(404, 'Service record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Service details retrieved.',
    data: service
  });
});

// @desc    Create a new service catalog listing
// @route   POST /api/admin/services
// @access  Private (Admin Session)
const createService = asyncHandler(async (req, res) => {
  const {
    name,
    shortDescription,
    fullDescription,
    originalPrice,
    discountedPrice,
    category,
    image,
    features,
    requiredDocuments,
    estimatedProcessingTime,
    isPopular,
    isActive
  } = req.body;

  // Basic validation checks
  if (!name || !shortDescription || !fullDescription || originalPrice === undefined || discountedPrice === undefined || !category || !image || !estimatedProcessingTime) {
    throw new ApiError(400, 'Please enter all required catalog fields.');
  }

  // Generate unique slug
  const slug = generateSlug(name);
  
  // Verify slug uniqueness
  const slugExists = await Service.findOne({ slug });
  if (slugExists) {
    throw new ApiError(400, `A service with the name '${name}' or slug '${slug}' already exists.`);
  }

  const newService = new Service({
    name,
    slug,
    shortDescription,
    fullDescription,
    originalPrice,
    discountedPrice,
    category,
    image,
    features: Array.isArray(features) ? features : [],
    requiredDocuments: Array.isArray(requiredDocuments) ? requiredDocuments : [],
    estimatedProcessingTime,
    isPopular: !!isPopular,
    isActive: isActive === undefined ? true : !!isActive
  });

  await newService.save();

  res.status(201).json({
    success: true,
    message: 'New service created successfully.',
    data: newService
  });
});

// @desc    Modify an existing service catalog listing
// @route   PATCH /api/admin/services/:id
// @access  Private (Admin Session)
const updateService = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Service ID format.');
  }

  const service = await Service.findById(id);
  if (!service) {
    throw new ApiError(404, 'Service record not found.');
  }

  // Update slug if service name is modified
  if (req.body.name && req.body.name !== service.name) {
    const slug = generateSlug(req.body.name);
    const slugExists = await Service.findOne({ slug, _id: { $ne: id } });
    if (slugExists) {
      throw new ApiError(400, `A service with the name '${req.body.name}' already exists.`);
    }
    req.body.slug = slug;
  }

  // Parse arrays
  if (req.body.features && !Array.isArray(req.body.features)) {
    req.body.features = [req.body.features];
  }
  if (req.body.requiredDocuments && !Array.isArray(req.body.requiredDocuments)) {
    req.body.requiredDocuments = [req.body.requiredDocuments];
  }

  const updatedService = await Service.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'Service details updated successfully.',
    data: updatedService
  });
});

// @desc    Delete a service listing from catalog
// @route   DELETE /api/admin/services/:id
// @access  Private (Admin Session)
const deleteService = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Service ID format.');
  }

  const service = await Service.findByIdAndDelete(id);
  if (!service) {
    throw new ApiError(404, 'Service record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Service listing deleted from catalog successfully.'
  });
});

module.exports = {
  getServices,
  getServiceBySlug,
  getAdminServices,
  getAdminServiceById,
  createService,
  updateService,
  deleteService,
};
