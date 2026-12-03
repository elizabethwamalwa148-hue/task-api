
export const validateQuery = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query)

  if (!result.success) {
    return res.status(422).json({
      error: {
        code: 'validation_failed',
        message: 'Invalid query parameters',
        details: result.error.issues,
      },
    })
  }

  res.locals.query = result.data
  next()
}