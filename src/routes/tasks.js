import { Router } from 'express'
import * as controller from '../controllers/tasks.js'
import { validate } from '../middleware/validate.js'
import {
  createTaskSchema,
  replaceTaskSchema,
  updateTaskSchema,
} from '../schemas/tasks.js'

const router = Router()

router.post('/', validate(createTaskSchema), controller.createTask)
router.get('/', controller.listTasks)
router.get('/:id', controller.getTask)
router.put('/:id', validate(replaceTaskSchema), controller.replaceTask)
router.patch('/:id', validate(updateTaskSchema), controller.updateTask)
router.delete('/:id', controller.deleteTask)

export default router