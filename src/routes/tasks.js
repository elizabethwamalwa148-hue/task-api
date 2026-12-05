import { Router } from 'express'
import * as controller from '../controllers/tasks.js'
import { validate } from '../middleware/validate.js'
import { requireJson } from '../middleware/requirejson.js'
import { methodHandlers } from '../middleware/methods.js'
import {
  createTaskSchema,
  replaceTaskSchema,
  updateTaskSchema,
} from '../schemas/tasks.js'

const router = Router()

const collection = methodHandlers(['GET', 'POST'])
const item = methodHandlers(['GET', 'PUT', 'PATCH', 'DELETE'])
.
router
  .route('/')
  .get(controller.listTasks)
  .post(requireJson, validate(createTaskSchema), controller.createTask)
  .options(collection.options)
  .all(collection.notAllowed)

router
  .route('/:id')
  .get(controller.getTask)
  .put(requireJson, validate(replaceTaskSchema), controller.replaceTask)
  .patch(requireJson, validate(updateTaskSchema), controller.updateTask)
  .delete(controller.deleteTask)
  .options(item.options)
  .all(item.notAllowed)

export default router