/**
 * Response Formatter
 * Standardized response formatting for API endpoints
 */

const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    data
  })
}

const sendError = (res, message = 'Error', statusCode = 400, error = null) => {
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(process.env.NODE_ENV === 'development' && error && { error })
  })
}

const sendPaginated = (res, data, pagination, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    data,
    pagination
  })
}

module.exports = {
  sendSuccess,
  sendError,
  sendPaginated
}
