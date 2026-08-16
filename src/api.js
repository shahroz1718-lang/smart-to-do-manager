// api.js
// A small fake REST layer over localStorage. Every function is async and
// returns a Promise so the components never have to change when this file
// starts making real network calls instead (see Project 3: Notes Vault).

const STORAGE_KEY = 'smart-todo-manager:tasks'

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (err) {
    console.error('Failed to read tasks from storage:', err)
    return []
  }
}

function writeStorage(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (err) {
    console.error('Failed to save tasks to storage:', err)
  }
}

// Simulates network latency so loading states are visible and meaningful.
function delay(value, ms = 150) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

// GET /api/todos
export async function getTodos() {
  return delay(readStorage())
}

// POST /api/todos
export async function addTodo(text, dueDate = null) {
  const trimmed = text.trim()
  if (!trimmed) {
    throw new Error('Task text cannot be empty')
  }
  const tasks = readStorage()
  const newTask = {
    id: crypto.randomUUID(),
    text: trimmed,
    completed: false,
    dueDate: dueDate || null,
    createdAt: Date.now(),
  }
  const updated = [newTask, ...tasks]
  writeStorage(updated)
  return delay(newTask)
}

// PUT /api/todos/reorder
// Persists a new task order after drag-and-drop reordering.
export async function reorderTodos(orderedIds) {
  const tasks = readStorage()
  const byId = new Map(tasks.map((task) => [task.id, task]))
  const reordered = orderedIds.map((id) => byId.get(id)).filter(Boolean)
  writeStorage(reordered)
  return delay(reordered)
}

// PUT /api/todos/:id
export async function updateTodo(id, updates) {
  const tasks = readStorage()
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) {
    throw new Error(`Task ${id} not found`)
  }
  tasks[index] = { ...tasks[index], ...updates }
  writeStorage(tasks)
  return delay(tasks[index])
}

// DELETE /api/todos/:id
export async function deleteTodo(id) {
  const tasks = readStorage()
  const updated = tasks.filter((task) => task.id !== id)
  writeStorage(updated)
  return delay({ id })
}
