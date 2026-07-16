const Blog = require('../models/Blog');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

// Helper to generate URL-safe slugs
const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

// @desc    Get all published blogs (Public visitor list)
// @route   GET /api/blogs
// @access  Public
const getBlogs = asyncHandler(async (req, res) => {
  const { search, tag, page = 1, limit = 6 } = req.query;

  const query = { isPublished: true };

  // Search filter matching inside title, content, or tags list
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } }
    ];
  }

  // Filter directly by tag label
  if (tag && tag !== 'All') {
    query.tags = tag;
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 6);
  const skipNum = (pageNum - 1) * limitNum;

  const totalItems = await Blog.countDocuments(query);
  const totalPages = Math.ceil(totalItems / limitNum);

  const blogs = await Blog.find(query)
    .sort({ createdAt: -1 })
    .skip(skipNum)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    message: 'Published blog posts retrieved.',
    data: blogs,
    pagination: {
      currentPage: pageNum,
      totalPages,
      totalItems,
      limit: limitNum
    }
  });
});

// @desc    Get single published blog details by slug
// @route   GET /api/blogs/:slug
// @access  Public
const getBlogBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const blog = await Blog.findOne({ slug, isPublished: true });

  if (!blog) {
    throw new ApiError(404, `Blog post not found with slug: '${slug}'`);
  }

  res.status(200).json({
    success: true,
    message: 'Blog post retrieved.',
    data: blog
  });
});

// @desc    Get all blogs, including drafts (Admin list)
// @route   GET /api/admin/blogs
// @access  Private (Admin Session)
const getAdminBlogs = asyncHandler(async (req, res) => {
  const { search } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } }
    ];
  }

  const blogs = await Blog.find(query).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: 'All administrative blogs retrieved successfully.',
    data: blogs
  });
});

// @desc    Get single blog details by database ID
// @route   GET /api/admin/blogs/:id
// @access  Private (Admin Session)
const getAdminBlogById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Blog ID format.');
  }

  const blog = await Blog.findById(id);

  if (!blog) {
    throw new ApiError(404, 'Blog record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Blog record details retrieved.',
    data: blog
  });
});

// @desc    Create a new blog post
// @route   POST /api/admin/blogs
// @access  Private (Admin Session)
const createBlog = asyncHandler(async (req, res) => {
  const { title, content, author, tags, image, isPublished } = req.body;

  if (!title || !content || !author) {
    throw new ApiError(400, 'Please enter title, content, and author properties.');
  }

  // Auto-generate URL safe slug
  const slug = generateSlug(title);

  // Check unique slug constraints
  const slugExists = await Blog.findOne({ slug });
  if (slugExists) {
    throw new ApiError(400, `An article with the title '${title}' already exists.`);
  }

  const newBlog = new Blog({
    title,
    slug,
    content,
    author,
    tags: Array.isArray(tags) ? tags : [],
    image: image || '/images/blogs/default.jpg',
    isPublished: isPublished === undefined ? false : !!isPublished
  });

  await newBlog.save();

  res.status(201).json({
    success: true,
    message: 'Blog post created successfully.',
    data: newBlog
  });
});

// @desc    Modify an existing blog post
// @route   PATCH /api/admin/blogs/:id
// @access  Private (Admin Session)
const updateBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Blog ID format.');
  }

  const blog = await Blog.findById(id);
  if (!blog) {
    throw new ApiError(404, 'Blog post not found.');
  }

  // Regenerate slug if title is modified
  if (req.body.title && req.body.title !== blog.title) {
    const slug = generateSlug(req.body.title);
    const slugExists = await Blog.findOne({ slug, _id: { $ne: id } });
    if (slugExists) {
      throw new ApiError(400, `An article with the title '${req.body.title}' already exists.`);
    }
    req.body.slug = slug;
  }

  if (req.body.tags && !Array.isArray(req.body.tags)) {
    req.body.tags = [req.body.tags];
  }

  const updatedBlog = await Blog.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: 'Blog post updated successfully.',
    data: updatedBlog
  });
});

// @desc    Delete a blog post
// @route   DELETE /api/admin/blogs/:id
// @access  Private (Admin Session)
const deleteBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid Blog ID format.');
  }

  const blog = await Blog.findByIdAndDelete(id);
  if (!blog) {
    throw new ApiError(404, 'Blog record not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Blog post deleted from database successfully.'
  });
});

module.exports = {
  getBlogs,
  getBlogBySlug,
  getAdminBlogs,
  getAdminBlogById,
  createBlog,
  updateBlog,
  deleteBlog
};
