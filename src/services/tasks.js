const tasks = []
let nextId = 1

const compareTitles = (a, b) =>
  a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })

export const list = ({
  done,
  q,
  sort = 'created',
  page = 1,
  limit = 10,
} = {}) => {
  let result = tasks

  if (done !== undefined) {
    result = result.filter((t) => t.done === done)
  }

  if (typeof q === 'string' && q.trim() !== '') {
    const needle = q.trim().toLowerCase()
    result = result.filter((t) => t.title.toLowerCase().includes(needle))
  }

  // Sort a copy so the stored array keeps its order. id is the tie-breaker.
  const direction = sort.startsWith('-') ? -1 : 1
  const field = sort.replace('-', '')
  result = [...result].sort((a, b) => {
    const order =
      field === 'title'
        ? compareTitles(a, b)
        : a.createdAt.localeCompare(b.createdAt)
    return (order || a.id - b.id) * direction
  })

  const total = result.length
  const start = (page - 1) * limit

  return {
    data: result.slice(start, start + limit),
    total,
  }
}

export const findById = (id) => tasks.find((t) => t.id === Number(id))

export const create = ({ title, done }) => {
  const task = {
    id: nextId++,
    title: title.trim(),
    done,
    createdAt: new Date().toISOString(),
  }
  tasks.push(task)
  return task
}


export const update = (id, { title, done }) => {
  const task = findById(id)
  if (!task) return undefined

  if (title !== undefined) task.title = title.trim()
  if (done !== undefined) task.done = done
  return task
}


export const remove = (id) => {
  const index = tasks.findIndex((t) => t.id === Number(id))
  if (index === -1) return false

  tasks.splice(index, 1)
  return true
}