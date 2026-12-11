import { Kanban, List } from 'lucide-react'

export function BoardViewSwitcher({ view, onChange }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-1">
      <button
        type="button"
        onClick={() => onChange('kanban')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
          view === 'kanban'
            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-2xs'
            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
        }`}
      >
        <Kanban className="h-3.5 w-3.5" />
        Kanban
      </button>
      <button
        type="button"
        onClick={() => onChange('list')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
          view === 'list'
            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-2xs'
            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
        }`}
      >
        <List className="h-3.5 w-3.5" />
        List
      </button>
    </div>
  )
}
