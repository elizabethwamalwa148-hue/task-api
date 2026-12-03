import express from 'express'
import { logger } from './middleware/logger.js'
import { notFound, errorHandler } from './middleware/errors.js'
import tasksRouter from './routes/tasks.js'

const app = express()

app.use(logger)
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Task API is running!')
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/tasks', tasksRouter)

// These two must stay LAST
app.use(notFound)
app.use(errorHandler)

export default app