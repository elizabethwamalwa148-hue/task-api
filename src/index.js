import express from 'express'

const app = express()

app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`)
  })
  next()
})

app.use(express.json())

const tasks = []
let nextId = 1

const isValidTitle = (value) => typeof value === 'string' && value.trim() !== ''
const findTask = (id) => tasks.find((t) => t.id === Number(id))

// Standard error format: { "error": { "code": "...", "message": "..." } }
const sendError = (res, status, code, message) =>
  res.status(status).json({ error: { code, message } })

app.get('/', (req, res) => {
  res.send('Task API is running!')
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/tasks', (req, res) => {
  const { title, done = false } = req.body ?? {}

  if (!isValidTitle(title)) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'title is required')
  }
  if (typeof done !== 'boolean') {
    return sendError(res, 400, 'VALIDATION_ERROR', 'done must be a boolean')
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    done,
    createdAt: new Date().toISOString(),
  }
  tasks.push(task)

  res.status(201).location(`/tasks/${task.id}`).json(task)
})

app.get('/tasks', (req, res) => {
  let result = tasks
  if (req.query.done !== undefined) {
    result = result.filter((t) => String(t.done) === req.query.done)
  }

  if (typeof req.query.q === 'string' && req.query.q.trim() !== '') {
    const needle = req.query.q.trim().toLowerCase()
    result = result.filter((t) => t.title.toLowerCase().includes(needle))
  }

  res.set('X-Total-Count', String(result.length))
  res.json(result)
})

app.get('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id)
  if (!task) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }
  res.json(task)
})

app.put('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id)
  if (!task) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }

  const { title, done } = req.body ?? {}
  if (!isValidTitle(title) || typeof done !== 'boolean') {
    return sendError(res, 400, 'VALIDATION_ERROR', 'title and done are both required')
  }

  // createdAt is left untouched on purpose
  task.title = title.trim()
  task.done = done
  res.json(task)
})

app.patch('/tasks/:id', (req, res) => {
  const task = findTask(req.params.id)
  if (!task) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }

  const { title, done } = req.body ?? {}
  if (title === undefined && done === undefined) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'send at least one of: title, done')
  }
  if (title !== undefined && !isValidTitle(title)) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'title must be a non-empty string')
  }
  if (done !== undefined && typeof done !== 'boolean') {
    return sendError(res, 400, 'VALIDATION_ERROR', 'done must be a boolean')
  }

  if (title !== undefined) task.title = title.trim()
  if (done !== undefined) task.done = done
  res.json(task)
})

app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex((t) => t.id === Number(req.params.id))
  if (index === -1) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }

  tasks.splice(index, 1)
  res.status(204).end()
})


app.use((req, res) => {
  sendError(res, 404, 'NOT_FOUND', 'Route not found')
})


app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)

  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'INVALID_JSON', 'Request body is not valid JSON')
  }

  console.error(err)
  sendError(res, 500, 'INTERNAL_ERROR', 'Internal server error')
})

const port = process.env.PORT ?? 3000
app.listen(port, () => console.log(`Listening on ${port}`))