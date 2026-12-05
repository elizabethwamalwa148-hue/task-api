import * as service from '../services/tasks.js'
import { sendError } from '../middleware/errors.js'

const isValidTitle = (value) => typeof value === 'string' && value.trim() !== ''

export const createTask = (req, res) => {
  const { title, done = false } = req.body ?? {}

  if (!isValidTitle(title)) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'title is required')
  }
  if (typeof done !== 'boolean') {
    return sendError(res, 400, 'VALIDATION_ERROR', 'done must be a boolean')
  }

  const task = service.create({ title, done })
  res.status(201).location(`/tasks/${task.id}`).json(task)
}

export const listTasks = (req, res) => {
  const { page, limit, sort, done, q } = res.locals.query
  const { data, total } = service.list({ page, limit, sort, done, q })

  res.set('X-Total-Count', String(total))
  res.json({
    data,
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  })
}

export const getTask = (req, res) => {
  const task = service.findById(req.params.id)
  if (!task) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }

  // Express adds a weak ETag to res.json() and answers a matching
  // If-None-Match with 304. Cache-Control makes clients revalidate each time.
  res.set('Cache-Control', 'private, no-cache')
  res.json(task)
}

export const replaceTask = (req, res) => {
  if (!service.findById(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }

  const { title, done } = req.body ?? {}
  if (!isValidTitle(title) || typeof done !== 'boolean') {
    return sendError(res, 400, 'VALIDATION_ERROR', 'title and done are both required')
  }

  res.json(service.update(req.params.id, { title, done }))
}

export const updateTask = (req, res) => {
  if (!service.findById(req.params.id)) {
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

  res.json(service.update(req.params.id, { title, done }))
}

export const deleteTask = (req, res) => {
  if (!service.remove(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found')
  }
  res.status(204).end()
}