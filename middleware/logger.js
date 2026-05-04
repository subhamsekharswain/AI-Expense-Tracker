/**
 * Logging Middleware
 * Logs all incoming HTTP requests
 */

const moment = require('moment')

const logRequest = (req, res, next) => {
  const timestamp = moment().format('YYYY-MM-DD HH:mm:ss')
  const method = req.method
  const url = req.originalUrl
  const ip = req.ip
  const userAgent = req.get('user-agent')
  const userId = req.user ? req.user._id : 'anonymous'

  console.log(
    `[${timestamp}] ${method} ${url} - IP: ${ip} - User: ${userId} - Agent: ${userAgent}`
  )

  res.on('finish', () => {
    console.log(`[${timestamp}] Response: ${res.statusCode}`)
  })

  next()
}

module.exports = logRequest
