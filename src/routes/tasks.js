import { Router } from 'express'
import * as controller from '../controllers/tasks.js'

const router = Router()

router.post('/', controller.createTask)
router.get('/', controller.listTasks)
router.get('/:id', controller.getTask)
router.put('/:id', controller.replaceTask)
router.patch('/:id', controller.updateTask)
router.delete('/:id', controller.deleteTask)

export default router