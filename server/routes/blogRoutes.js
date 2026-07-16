const express = require('express');
const router = express.Router();
const { 
  getBlogs,
  getBlogBySlug,
  getAdminBlogs,
  getAdminBlogById,
  createBlog,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Public visitor routes
router.get('/blogs', getBlogs);
router.get('/blogs/:slug', getBlogBySlug);

// Protected Admin CRUD routes (Requires valid protectAdmin JWT cookie validation)
router.get('/admin/blogs', protectAdmin, getAdminBlogs);
router.get('/admin/blogs/:id', protectAdmin, getAdminBlogById);
router.post('/admin/blogs', protectAdmin, createBlog);
router.patch('/admin/blogs/:id', protectAdmin, updateBlog);
router.delete('/admin/blogs/:id', protectAdmin, deleteBlog);

module.exports = router;
