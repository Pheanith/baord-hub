export function StatCard({ icon: Icon, label, value, accentBg, accentText }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] transition-transform duration-150 hover:-translate-y-0.5">
      <div
        style={{ backgroundColor: accentBg, color: accentText || '#48434A' }}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="font-display text-2xl font-extrabold text-[var(--text-primary)] leading-none">
          {value}
        </p>
        <p className="mt-1 truncate text-xs font-medium text-[var(--text-muted)]">
          {label}
        </p>
      </div>
    </div>
  )
}
