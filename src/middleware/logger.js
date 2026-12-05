export const logger = (req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    console.log(
      JSON.stringify({
        time: new Date().toISOString(),
        id: req.id,
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        durationMs: Date.now() - start,
      }),
    )
  })
  next()
}