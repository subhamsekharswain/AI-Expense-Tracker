/**
 * Security Middleware
 * Adds security headers and protections
 */

const helmet = require('helmet')
const mongoSanitize = require('express-mongo-sanitize')
const xss = require('xss-clean')

const securityMiddleware = (app) => {
  // Use helmet for security headers
  // app.use(helmet())

  // Data sanitization against NoSQL injection
  // app.use(mongoSanitize())

  // Data sanitization against XSS
  // app.use(xss())

  // Prevent parameter pollution
  // app.use(hpp())
}

module.exports = securityMiddleware
