import express from 'express'
import { requestId } from './middleware/requestid.js'
import { logger } from './middleware/logger.js'
import { notFound, errorHandler } from './middleware/errors.js'
import tasksRouter from './routes/tasks.js'
import docsRouter from './routes/docs.js'

const app = express()

app.use(requestId)
app.use(logger)
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Task API is running!')
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/docs', docsRouter)
app.use('/tasks', tasksRouter)


app.use(notFound)
app.use(errorHandler)

export default app