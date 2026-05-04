/**
 * Custom Error Handler
 * Centralized error handling for the application
 */

class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    Error.captureStackTrace(this, this.constructor)
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400)
    this.name = 'ValidationError'
  }
}

class AuthenticationError extends AppError {
  constructor(message) {
    super(message, 401)
    this.name = 'AuthenticationError'
  }
}

class AuthorizationError extends AppError {
  constructor(message) {
    super(message, 403)
    this.name = 'AuthorizationError'
  }
}

class NotFoundError extends AppError {
  constructor(message) {
    super(message, 404)
    this.name = 'NotFoundError'
  }
}

class ConflictError extends AppError {
  constructor(message) {
    super(message, 409)
    this.name = 'ConflictError'
  }
}

class InternalServerError extends AppError {
  constructor(message) {
    super(message, 500)
    this.name = 'InternalServerError'
  }
}

const errorHandler = (err, req, res, next) => {
  const { statusCode = 500, message } = err

  console.error(`[Error] ${err.name}: ${message}`)

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  })
}

module.exports = {
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  InternalServerError,
  errorHandler
}
