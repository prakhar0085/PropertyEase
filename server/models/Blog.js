const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Blog title is required'],
    trim: true,
  },
  slug: {
    type: String,
    required: [true, 'Blog slug is required'],
    unique: true,
    index: true,
    trim: true,
  },
  excerpt: {
    type: String,
    required: [true, 'Blog excerpt is required'],
    trim: true,
  },
  content: {
    type: String,
    required: [true, 'Blog content is required'],
    trim: true,
  },
  featuredImage: {
    type: String,
    required: [true, 'Featured image path is required'],
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
  },
  tags: {
    type: [String],
    default: [],
  },
  isPublished: {
    type: Boolean,
    default: false,
    index: true,
  },
  publishedAt: {
    type: Date,
  }
}, {
  timestamps: true
});

// Set publishedAt timestamp automatically if isPublished becomes true
blogSchema.pre('save', function(next) {
  if (this.isModified('isPublished') && this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

const Blog = mongoose.model('Blog', blogSchema);
module.exports = Blog;
