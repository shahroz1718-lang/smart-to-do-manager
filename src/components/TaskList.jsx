import { useState } from 'react'
import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks, filter, onToggle, onEdit, onDelete, onReorder }) {
  const [draggedId, setDraggedId] = useState(null)

  const filtered = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed
    if (filter === 'Done') return task.completed
    return true
  })

  if (filtered.length === 0) {
    return (
      <p className="py-10 text-center font-mono text-sm text-ledger-ink/40">
        {filter === 'All' && 'No tasks yet — add your first one above.'}
        {filter === 'Active' && 'Nothing active. Clear ledger.'}
        {filter === 'Done' && 'Nothing marked done yet.'}
      </p>
    )
  }

  function handleDragStart(id) {
    setDraggedId(id)
  }

  function handleDragOver(e, overId) {
    e.preventDefault()
    if (draggedId === null || draggedId === overId) return

    const currentOrder = filtered.map((t) => t.id)
    const from = currentOrder.indexOf(draggedId)
    const to = currentOrder.indexOf(overId)
    if (from === -1 || to === -1) return

    const reorderedVisible = [...currentOrder]
    reorderedVisible.splice(from, 1)
    reorderedVisible.splice(to, 0, draggedId)

    // Rebuild the full task order: keep non-visible tasks in place,
    // splice the reordered visible ones back in.
    const visibleSet = new Set(currentOrder)
    const fullOrder = []
    let visibleCursor = 0
    tasks.forEach((t) => {
      if (visibleSet.has(t.id)) {
        fullOrder.push(reorderedVisible[visibleCursor])
        visibleCursor += 1
      } else {
        fullOrder.push(t.id)
      }
    })
    onReorder(fullOrder)
  }

  function handleDrop(e) {
    e.preventDefault()
  }

  function handleDragEnd() {
    setDraggedId(null)
  }

  return (
    <ul>
      {filtered.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          isDragging={draggedId === task.id}
          onDragStart={() => handleDragStart(task.id)}
          onDragOver={(e) => handleDragOver(e, task.id)}
          onDrop={handleDrop}
          onDragEnd={handleDragEnd}
        />
      ))}
    </ul>
  )
}
