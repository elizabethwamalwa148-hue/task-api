const tasks = []
let nextId = 1

export const list = ({ done, q } = {}) => {
  let result = tasks

  if (done !== undefined) {
    result = result.filter((t) => String(t.done) === done)
  }

  if (typeof q === 'string' && q.trim() !== '') {
    const needle = q.trim().toLowerCase()
    result = result.filter((t) => t.title.toLowerCase().includes(needle))
  }

  return result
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