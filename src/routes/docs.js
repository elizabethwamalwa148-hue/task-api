import { Router } from 'express'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import swaggerUi from 'swagger-ui-express'
import YAML from 'yaml'


const specFile = fileURLToPath(new URL('../../openapi.yaml', import.meta.url))
const spec = YAML.parse(readFileSync(specFile, 'utf8'))

const router = Router()

router.use('/', swaggerUi.serve, swaggerUi.setup(spec, { customSiteTitle: 'Task API docs' }))

export default router