import { useEffect, useState } from 'react'
import { getTodos, addTodo, updateTodo, deleteTodo, reorderTodos } from './api.js'
import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'
import FilterTabs from './components/FilterTabs.jsx'
import TaskList from './components/TaskList.jsx'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getTodos()
      .then(setTasks)
      .catch(() => setError('Could not load your tasks.'))
      .finally(() => setIsLoading(false))
  }, [])

  async function handleAdd(text, dueDate) {
    try {
      const newTask = await addTodo(text, dueDate)
      setTasks((prev) => [newTask, ...prev])
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleReorder(orderedIds) {
    const byId = new Map(tasks.map((t) => [t.id, t]))
    const reordered = orderedIds.map((id) => byId.get(id)).filter(Boolean)
    setTasks(reordered)
    try {
      await reorderTodos(orderedIds)
    } catch {
      setError('Could not save the new order.')
    }
  }

  async function handleToggle(id, completed) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed } : t)))
    try {
      await updateTodo(id, { completed })
    } catch {
      setError('Could not update that task.')
    }
  }

  async function handleEdit(id, text) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
    try {
      await updateTodo(id, { text })
    } catch {
      setError('Could not save that edit.')
    }
  }

  async function handleDelete(id) {
    const prevTasks = tasks
    setTasks((prev) => prev.filter((t) => t.id !== id))
    try {
      await deleteTodo(id)
    } catch {
      setError('Could not delete that task.')
      setTasks(prevTasks)
    }
  }

  const active = tasks.filter((t) => !t.completed).length
  const completed = tasks.length - active

  return (
    <div className="min-h-screen px-4 py-10 sm:py-16">
      <div className="ledger-perforation mx-auto max-w-lg rounded-t-xl bg-ledger-bg pb-1" />
      <main className="mx-auto max-w-lg rounded-b-xl border border-ledger-line bg-ledger-card p-6 shadow-sm sm:p-8">
        <Header total={tasks.length} active={active} completed={completed} />

        <TaskForm onAdd={handleAdd} />

        {error && (
          <p className="mb-4 rounded-lg bg-ledger-rust/10 px-3 py-2 text-sm text-ledger-rust">
            {error}
          </p>
        )}

        <FilterTabs filter={filter} onChange={setFilter} />

        {isLoading ? (
          <p className="py-10 text-center font-mono text-sm text-ledger-ink/40">
            Loading ledger...
          </p>
        ) : (
          <TaskList
            tasks={tasks}
            filter={filter}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onReorder={handleReorder}
          />
        )}
      </main>
      <p className="mx-auto mt-4 max-w-lg text-center font-mono text-xs text-ledger-ink/30">
        double-click a task to rename it
      </p>
    </div>
  )
}
