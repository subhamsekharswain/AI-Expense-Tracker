/**
 * Application Constants
 * Centralized constants used throughout the application
 */

const CONSTANTS = {
  // Record types
  RECORD_TYPE: {
    EXPENSE: 'expense',
    REVENUE: 'revenue'
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 15,
    MAX_LIMIT: 100
  },

  // Budget defaults
  BUDGET: {
    DEFAULT_AMOUNT: 20000
  },

  // Session
  SESSION: {
    SECRET: process.env.SESSION_SECRET || 'your-secret-key',
    COOKIE_MAX_AGE: 1000 * 60 * 60 * 24 // 24 hours
  },

  // File upload
  FILE_UPLOAD: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_FORMATS: ['jpg', 'jpeg', 'png', 'gif']
  },

  // Messages
  MESSAGES: {
    SUCCESS: 'Operation successful',
    ERROR: 'An error occurred',
    NOT_FOUND: 'Resource not found',
    UNAUTHORIZED: 'Unauthorized access',
    INVALID_INPUT: 'Invalid input provided'
  },

  // API Response codes
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_ERROR: 500
  },

  // Cache durations (in seconds)
  CACHE: {
    CATEGORY: 3600, // 1 hour
    USER: 1800, // 30 minutes
    RECORDS: 600 // 10 minutes
  }
}

module.exports = CONSTANTS
