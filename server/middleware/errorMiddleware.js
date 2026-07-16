const ApiError = require('../utils/ApiError');

const errorHandler = (err, req, res, next) => {
  let error = err;

  // Cast Mongoose CastError (Invalid ObjectIds)
  if (error.name === 'CastError') {
    const message = `Resource not found. Invalid field format: ${error.path}`;
    error = new ApiError(400, message);
  }

  // Mongoose duplicate key validation (11000)
  if (error.code === 11000) {
    const key = Object.keys(error.keyValue)[0];
    const message = `Duplicate value entered for field: ${key}. Please use another value.`;
    error = new ApiError(400, message);
  }

  // Mongoose validation errors
  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors).map(val => val.message).join(', ');
    error = new ApiError(400, message);
  }

  // Wrap random native errors in ApiError structure
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, error.stack);
  }

  // Log critical error traces in development or 500 errors
  if (process.env.NODE_ENV !== 'production' || error.statusCode === 500) {
    console.error(`[Error Log] Status: ${error.statusCode} | Msg: ${error.message}`);
    if (error.stack) {
      console.error(error.stack);
    }
  }

  // Send uniform JSON response format
  res.status(error.statusCode).json({
    success: false,
    message: error.message
  });
};

module.exports = errorHandler;
