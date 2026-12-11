export function Badge({
  children,
  bg,
  text,
  className = '',
  dotColor,
}) {
  return (
    <span
      style={{
        backgroundColor: bg || 'var(--bg-surface-muted)',
        color: text || 'var(--text-primary)',
      }}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-tight whitespace-nowrap ${className}`}
    >
      {dotColor && (
        <span
          className="h-1.5 w-1.5 rounded-full shrink-0"
          style={{ backgroundColor: dotColor }}
        />
      )}
      {children}
    </span>
  )
}
