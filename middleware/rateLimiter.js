/**
 * Rate Limiting Middleware
 * Prevents abuse by limiting requests per user
 */

const rateLimit = require('express-rate-limit')

const createRateLimiter = (windowMs = 15 * 60 * 1000, maxRequests = 100) => {
  return rateLimit({
    windowMs,
    max: maxRequests,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false
  })
}

const authLimiter = createRateLimiter(15 * 60 * 1000, 5) // 5 requests per 15 minutes

const apiLimiter = createRateLimiter(15 * 60 * 1000, 100) // 100 requests per 15 minutes

module.exports = {
  createRateLimiter,
  authLimiter,
  apiLimiter
}
