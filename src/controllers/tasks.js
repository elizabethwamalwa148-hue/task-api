import * as service from '../services/tasks.js';
import { sendError } from '../middleware/errors.js';

export const createTask = (req, res) => {
  const task = service.create(req.body);
  res.status(201).location(`/tasks/${task.id}`).json(task);
};

export const listTasks = (req, res) => {
  const result = service.list({ done: req.query.done, q: req.query.q });
  res.set('X-Total-Count', String(result.length));
  res.json(result);
};

export const getTask = (req, res) => {
  const task = service.findById(req.params.id);
  if (!task) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found');
  }
  res.json(task);
};

export const replaceTask = (req, res) => {
  if (!service.findById(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found');
  }

  res.json(service.update(req.params.id, req.body));
};

export const updateTask = (req, res) => {
  if (!service.findById(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found');
  }

  res.json(service.update(req.params.id, req.body));
};

export const deleteTask = (req, res) => {
  if (!service.remove(req.params.id)) {
    return sendError(res, 404, 'NOT_FOUND', 'Task not found');
  }
  res.status(204).end();
};
