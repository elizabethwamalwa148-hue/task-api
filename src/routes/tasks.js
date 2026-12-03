import { Router } from 'express';
import {
  listTasks,
  getTask,
  createTask,
  replaceTask,
  updateTask,
  deleteTask,
} from '../controllers/tasks.js';
import { validateBody } from '../middleware/validate.js';
import {
  createTaskSchema,
  replaceTaskSchema,
  updateTaskSchema,
} from '../schemas/tasks.js';

const router = Router();

router.get('/', listTasks);
router.get('/:id', getTask);
router.post('/', validateBody(createTaskSchema), createTask);
router.put('/:id', validateBody(replaceTaskSchema), replaceTask);
router.patch('/:id', validateBody(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;
