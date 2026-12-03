export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(422).json({
      error: {
        code: "validation_failed",
        message: "Invalid request body",
        details: result.error.issues,
      },
    });
  }
  req.body = result.data;
  next();
};