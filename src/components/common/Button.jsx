export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary-strong)] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]'

  const variants = {
    primary:
      'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] hover:brightness-95 shadow-xs border border-[var(--border-soft)]',
    secondary:
      'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] border border-[var(--border-soft)]',
    blush:
      'bg-[var(--accent-secondary-soft)] text-[var(--text-primary)] hover:bg-[var(--accent-secondary)] border border-[var(--border-soft)]',
    blue:
      'bg-[var(--accent-blue-soft)] text-[var(--text-primary)] hover:bg-[var(--accent-blue)] border border-[var(--border-soft)]',
    ghost:
      'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]',
    danger:
      'bg-[#F9D8DF] text-[#7A2E3F] hover:bg-[#F4C2CD] border border-[#EAB5C1]',
  }

  const sizes = {
    xs: 'text-xs px-2.5 py-1.5',
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-sm px-5 py-2.5',
    icon: 'p-2',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
