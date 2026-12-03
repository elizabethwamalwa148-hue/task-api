// Standard error format: { "error": { "code": "...", "message": "..." } }
export const sendError = (res, status, code, message) =>
  res.status(status).json({ error: { code, message } })

export const notFound = (req, res) => {
  sendError(res, 404, 'NOT_FOUND', 'Route not found')
}

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err)

  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'invalid_json', 'Request body is not valid JSON')
  }

  console.error(err)
  sendError(res, 500, 'INTERNAL_ERROR', 'Internal server error')
}