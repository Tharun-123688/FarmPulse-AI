/**
 * Handles requests to undefined routes by forwarding a 404 error.
 */
export function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
}

/**
 * Central Express error-handling middleware.
 */
export function errorHandler(err, req, res, _next) {
  let statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500)
  let message = err.message || 'Internal Server Error'

  if (err.code === 11000) {
    statusCode = 409
    const duplicateField = Object.keys(err.keyValue || {})[0] || 'field'
    message = `An account with this ${duplicateField} already exists.`
  } else if (err.name === 'ValidationError') {
    statusCode = 400
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(' ')
  } else if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid identifier format.'
  } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Invalid or expired authentication token.'
  }

  const isDev = (process.env.NODE_ENV || 'development') === 'development'

  if (statusCode >= 500) {
    console.error(`[Server Error] ${message}`)
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(isDev && err.stack ? { stack: err.stack } : {}),
  })
}
