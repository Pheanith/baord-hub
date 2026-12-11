export function Input({
  label,
  error,
  className = '',
  id,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary-strong)] focus:bg-[var(--bg-surface)] focus:outline-none ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-[#C2546A]">{error}</span>}
    </div>
  )
}

export function Textarea({
  label,
  className = '',
  id,
  rows = 3,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        className={`w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary-strong)] focus:bg-[var(--bg-surface)] focus:outline-none resize-y ${className}`}
        {...props}
      />
    </div>
  )
}
