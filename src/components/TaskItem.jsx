import { useState } from 'react'

function formatDueDate(dueDate) {
  if (!dueDate) return null
  const date = new Date(`${dueDate}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const isOverdue = date < today
  const label = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  return { label, isOverdue }
}

export default function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  function saveEdit() {
    const trimmed = draft.trim()
    if (!trimmed) {
      setDraft(task.text)
      setIsEditing(false)
      return
    }
    if (trimmed !== task.text) onEdit(task.id, trimmed)
    setIsEditing(false)
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task.text}"? This can't be undone.`)) {
      onDelete(task.id)
    }
  }

  const due = !task.completed ? formatDueDate(task.dueDate) : null

  return (
    <li
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`group flex items-center gap-3 border-b border-ledger-line py-3 last:border-none transition ${
        isDragging ? 'opacity-40' : ''
      }`}
    >
      <span
        className="cursor-grab select-none text-ledger-ink/25 hover:text-ledger-ink/50 active:cursor-grabbing"
        aria-hidden="true"
        title="Drag to reorder"
      >
        ⠿
      </span>
      <button
        onClick={() => onToggle(task.id, !task.completed)}
        aria-label={task.completed ? 'Mark as active' : 'Mark as done'}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition ${
          task.completed
            ? 'border-ledger-sage bg-ledger-sage text-white'
            : 'border-ledger-line hover:border-ledger-amber'
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
            <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') saveEdit()
            if (e.key === 'Escape') {
              setDraft(task.text)
              setIsEditing(false)
            }
          }}
          className="flex-1 rounded border border-ledger-amber bg-white px-2 py-1 text-ledger-ink focus:outline-none"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={`flex-1 cursor-text ${
            task.completed ? 'text-ledger-ink/40 line-through decoration-2' : 'text-ledger-ink'
          }`}
        >
          {task.text}
          {due && (
            <span
              className={`ml-2 inline-block rounded-sm border px-1 text-[10px] font-mono uppercase tracking-wider align-middle ${
                due.isOverdue
                  ? 'border-ledger-rust text-ledger-rust'
                  : 'border-ledger-line text-ledger-ink/40'
              }`}
            >
              {due.isOverdue ? `overdue · ${due.label}` : due.label}
            </span>
          )}
          {task.completed && (
            <span className="done-stamp ml-2 inline-block rounded-sm border border-ledger-sage px-1 text-[10px] font-mono uppercase tracking-wider text-ledger-sage align-middle">
              done
            </span>
          )}
        </span>
      )}

      <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            aria-label="Edit task"
            className="rounded p-1.5 text-ledger-ink/50 hover:bg-ledger-line hover:text-ledger-ink"
          >
            ✎
          </button>
        )}
        <button
          onClick={handleDelete}
          aria-label="Delete task"
          className="rounded p-1.5 text-ledger-ink/50 hover:bg-ledger-rust/10 hover:text-ledger-rust"
        >
          ✕
        </button>
      </div>
    </li>
  )
}
