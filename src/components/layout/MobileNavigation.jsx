import { CheckSquare, Heart, Kanban, LayoutDashboard, Settings } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const MOBILE_ITEMS = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/boards', label: 'Boards', icon: Kanban },
  { to: '/my-tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/favorites', label: 'Saved', icon: Heart },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function MobileNavigation() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-30 flex md:hidden items-center justify-around border-t border-[var(--border-soft)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-2 py-1.5"
    >
      {MOBILE_ITEMS.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-[var(--text-primary)] bg-[var(--accent-primary)]/60 font-semibold'
                  : 'text-[var(--text-muted)]'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
