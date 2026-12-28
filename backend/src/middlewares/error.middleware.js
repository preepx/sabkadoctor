import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function globalErrorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal server error';

  // Malformed JSON request body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON request body.';
  }

  // Payload too large (e.g. oversized image upload)
  if (err.type === 'entity.too.large' || statusCode === 413) {
    statusCode = 413;
    message = 'Uploaded file is too large. Please choose an image under 2 MB.';
  }

  // Mongoose invalid ObjectId / CastError
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid identifier provided.';
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyPattern || {})[0] || 'email';
    if (duplicateField === 'email') {
      message = 'An account with this email already exists. Please log in.';
    } else if (duplicateField === 'googleId') {
      message = 'This Google account is already linked to another user.';
    } else if (duplicateField === 'appleId') {
      message = 'This Apple account is already linked to another user.';
    } else {
      message = `Duplicate value for ${duplicateField}.`;
    }
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Session expired or invalid. Please log in again.';
  }

  if (statusCode >= 500) {
    console.error('[Server Error]', err);
    if (env.nodeEnv === 'production' && !(err instanceof ApiError)) {
      message = 'Something went wrong on the server. Please try again.';
    }
  }

  const payload = {
    success: false,
    message,
    ...(err.errors?.length ? { errors: err.errors } : {}),
    ...(env.nodeEnv === 'development' && statusCode >= 500 ? { stack: err.stack } : {}),
  };

  res.status(statusCode).json(payload);
}
