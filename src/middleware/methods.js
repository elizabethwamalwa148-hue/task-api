import { sendError } from './errors.js'


export const methodHandlers = (methods) => {
  const allowed = [
    ...new Set([...methods, ...(methods.includes('GET') ? ['HEAD'] : []), 'OPTIONS']),
  ]
  const allow = allowed.join(', ')

  return {
    options: (req, res) => {
      res.set('Allow', allow).status(204).end()
    },
    notAllowed: (req, res) => {
      res.set('Allow', allow)
      return sendError(
        res,
        405,
        'METHOD_NOT_ALLOWED',
        `${req.method} is not allowed on this route. Allowed: ${allow}`,
      )
    },
  }
}