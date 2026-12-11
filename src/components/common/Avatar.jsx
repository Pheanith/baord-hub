import { getColorOption } from '../../constants/colors'

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function Avatar({ member, size = 'md', className = '' }) {
  const sizes = {
    xs: 'h-5 w-5 text-[10px]',
    sm: 'h-6 w-6 text-[11px]',
    md: 'h-8 w-8 text-xs',
    lg: 'h-10 w-10 text-sm',
  }

  if (!member) {
    return (
      <div
        title="Unassigned"
        className={`inline-flex items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-soft)] text-[var(--text-muted)] font-semibold shrink-0 ${sizes[size]} ${className}`}
      >
        ?
      </div>
    )
  }

  if (member.avatarUrl) {
    return (
      <img
        src={member.avatarUrl}
        alt={member.name}
        title={member.name}
        className={`rounded-full object-cover border border-[var(--border-soft)] shrink-0 ${sizes[size]} ${className}`}
      />
    )
  }

  const palette = getColorOption(member.color)

  return (
    <div
      title={member.name}
      style={{ backgroundColor: palette.bg, color: palette.text }}
      className={`inline-flex items-center justify-center rounded-full font-bold border border-white/50 shadow-2xs shrink-0 ${sizes[size]} ${className}`}
    >
      {getInitials(member.name)}
    </div>
  )
}
