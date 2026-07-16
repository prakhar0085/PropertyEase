const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    required: true,
    enum: ['pending', 'contacted', 'documents_received', 'processing', 'completed', 'cancelled']
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

const serviceRequestSchema = new mongoose.Schema({
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: [true, 'Service reference is required'],
  },
  name: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Customer email is required'],
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Customer phone number is required'],
    trim: true,
  },
  message: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'documents_received', 'processing', 'completed', 'cancelled'],
    default: 'pending',
  },
  adminNotes: {
    type: String,
    default: '',
  },
  statusHistory: {
    type: [statusHistorySchema],
    default: [],
  }
}, {
  timestamps: true
});

// Middleware hook to automatically update statusHistory
serviceRequestSchema.pre('save', function(next) {
  if (this.isNew) {
    // Automatically push the initial status state
    this.statusHistory = [{
      status: this.status || 'pending',
      updatedAt: new Date()
    }];
  } else if (this.isModified('status')) {
    // Append the new status history tracking record
    this.statusHistory.push({
      status: this.status,
      updatedAt: new Date()
    });
  }
  next();
});

const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema);
module.exports = ServiceRequest;
