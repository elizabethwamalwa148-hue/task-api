import { sendError } from './errors.js'


export const requireJson = (req, res, next) => {
  const type = (req.get('Content-Type') ?? '').split(';')[0].trim().toLowerCase()

  if (type !== 'application/json') {
    return sendError(
      res,
      415,
      'UNSUPPORTED_MEDIA_TYPE',
      'Content-Type must be application/json',
    )
  }
  next()
}