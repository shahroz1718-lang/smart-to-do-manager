export default function Header({ total, active, completed }) {
  return (
    <header className="mb-6">
      <p className="font-mono text-xs tracking-widest text-ledger-amber uppercase mb-1">
        Ledger &middot; {new Date().toLocaleDateString(undefined, { weekday: 'long' })}
      </p>
      <h1 className="font-display text-3xl font-bold text-ledger-ink">
        Smart To-Do Manager
      </h1>
      <div className="flex gap-4 mt-3 font-mono text-sm text-ledger-ink/70">
        <span>
          <strong className="text-ledger-ink">{total}</strong> total
        </span>
        <span>
          <strong className="text-ledger-amber">{active}</strong> active
        </span>
        <span>
          <strong className="text-ledger-sage">{completed}</strong> done
        </span>
      </div>
    </header>
  )
}
