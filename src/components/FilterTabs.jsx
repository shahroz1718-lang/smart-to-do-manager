const FILTERS = ['All', 'Active', 'Done']

export default function FilterTabs({ filter, onChange }) {
  return (
    <div className="flex gap-1 mb-4 border-b border-ledger-line">
      {FILTERS.map((option) => {
        const isActive = filter === option
        return (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition ${
              isActive
                ? 'border-ledger-amber text-ledger-ink'
                : 'border-transparent text-ledger-ink/50 hover:text-ledger-ink'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
