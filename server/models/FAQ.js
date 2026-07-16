const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question is required'],
    trim: true,
  },
  answer: {
    type: String,
    required: [true, 'Answer is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'FAQ Category is required'],
    trim: true,
  },
  order: {
    type: Number,
    required: [true, 'Display order number is required'],
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true,
  }
}, {
  timestamps: true
});

const FAQ = mongoose.model('FAQ', faqSchema);
module.exports = FAQ;
