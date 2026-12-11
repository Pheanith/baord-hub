import {
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Heart,
  Kanban,
  LayoutDashboard,
  Plus,
  Settings,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'
import { Avatar } from '../common/Avatar'
import { Button } from '../common/Button'

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/boards', label: 'My Boards', icon: Kanban },
  { to: '/my-tasks', label: 'My Tasks', icon: CheckSquare },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  collapsed,
  onToggleCollapse,
  onOpenCreateBoard,
  mobileOpen,
  onCloseMobile,
}) {
  const members = useAppStore((s) => s.members)
  const currentUserId = useAppStore((s) => s.currentUserId)
  const currentUser = members.find((m) => m.id === currentUserId) || members[0]

  const navContent = (
    <div className="flex h-full flex-col justify-between p-3.5">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 px-1.5 py-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-secondary-soft)] text-[var(--text-primary)] border border-[var(--border-soft)] shadow-2xs">
              <Flower2 className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <span className="block font-display text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                  CozyBoard
                </span>
                <span className="block truncate text-[11px] text-[var(--text-muted)]">
                  A little workspace for big ideas
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Create Board CTA */}
        <div className="mt-4">
          <Button
            variant="blush"
            onClick={() => {
              onOpenCreateBoard?.()
              onCloseMobile?.()
            }}
            className={`w-full ${collapsed ? 'px-0 justify-center' : 'justify-start'}`}
            title="Create Board"
          >
            <Plus className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Create Board</span>}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="mt-5 flex flex-col gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                    collapsed ? 'justify-center px-2' : ''
                  } ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-2xs font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* User profile footer */}
      <NavLink
        to="/settings"
        onClick={onCloseMobile}
        className={`mt-4 flex items-center gap-2.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-2.5 hover:bg-[var(--bg-hover)] transition-colors ${
          collapsed ? 'justify-center p-2' : ''
        }`}
      >
        <Avatar member={currentUser} size="md" />
        {!collapsed && currentUser && (
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-[var(--text-primary)]">
              {currentUser.name}
            </p>
            <p className="truncate text-[11px] text-[var(--text-muted)]">
              {currentUser.role || 'Workspace Member'}
            </p>
          </div>
        )}
      </NavLink>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden md:flex flex-col shrink-0 border-r border-[var(--border-soft)] bg-[var(--bg-sidebar)] transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        {navContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden bg-black/30 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile?.()
          }}
        >
          <aside className="w-68 max-w-[85vw] h-full bg-[var(--bg-sidebar)] border-r border-[var(--border-soft)] shadow-[var(--shadow-float)]">
            {navContent}
          </aside>
        </div>
      )}
    </>
  )
}
