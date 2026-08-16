import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) {
      setError('Write something before adding it to the ledger.')
      return
    }
    onAdd(text, dueDate || null)
    setText('')
    setDueDate('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-5">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (error) setError('')
          }}
          placeholder="Add a task..."
          className="flex-1 rounded-lg border border-ledger-line bg-white px-4 py-2.5 text-ledger-ink placeholder:text-ledger-ink/40 focus:outline-none focus:ring-2 focus:ring-ledger-amber/50"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
          className="rounded-lg border border-ledger-line bg-white px-3 py-2.5 font-mono text-sm text-ledger-ink/70 focus:outline-none focus:ring-2 focus:ring-ledger-amber/50"
        />
        <button
          type="submit"
          className="rounded-lg bg-ledger-ink px-5 py-2.5 font-medium text-white transition hover:bg-ledger-ink/90 focus:outline-none focus:ring-2 focus:ring-ledger-amber/50"
        >
          Add
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-ledger-rust">{error}</p>}
    </form>
  )
}
