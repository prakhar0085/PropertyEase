const mongoose = require('mongoose');

const contactMessageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Sender name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Sender email address is required'],
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Sender phone number is required'],
    trim: true,
  },
  subject: {
    type: String,
    required: [true, 'Message subject is required'],
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'Message content is required'],
    trim: true,
  },
  status: {
    type: String,
    enum: ['new', 'read', 'resolved'],
    default: 'new',
    index: true,
  }
}, {
  timestamps: true
});

const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);
module.exports = ContactMessage;
