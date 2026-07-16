const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
  },
  slug: {
    type: String,
    required: [true, 'Service slug is required'],
    unique: true,
    index: true,
    trim: true,
  },
  shortDescription: {
    type: String,
    required: [true, 'Short description is required'],
    trim: true,
  },
  fullDescription: {
    type: String,
    required: [true, 'Full description is required'],
    trim: true,
  },
  originalPrice: {
    type: Number,
    required: [true, 'Original price is required'],
    min: [0, 'Price cannot be negative'],
  },
  discountedPrice: {
    type: Number,
    required: [true, 'Discounted price is required'],
    min: [0, 'Discounted price cannot be negative'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Property Documentation',
      'Registration Services',
      'Legal Services',
      'Tax Services',
      'Verification Services'
    ],
    index: true,
  },
  image: {
    type: String,
    required: [true, 'Image path or URL is required'],
  },
  features: {
    type: [String],
    default: [],
  },
  requiredDocuments: {
    type: [String],
    default: [],
  },
  estimatedProcessingTime: {
    type: String,
    required: [true, 'Estimated processing time is required'],
  },
  isPopular: {
    type: Boolean,
    default: false,
    index: true,
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true,
  }
}, {
  timestamps: true
});

const Service = mongoose.model('Service', serviceSchema);
module.exports = Service;
