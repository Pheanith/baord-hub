import { Bell, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'
import { useThemeStore } from '../../store/useThemeStore'
import { formatRelativeTime } from '../../utils/dateUtils'
import { Avatar } from '../common/Avatar'
import { Dropdown } from '../common/Dropdown'

export function Header({ title, subtitle, onOpenMobileMenu }) {
  const navigate = useNavigate()
  const searchQuery = useAppStore((s) => s.searchQuery)
  const setSearchQuery = useAppStore((s) => s.setSearchQuery)
  const activities = useAppStore((s) => s.activities)
  const members = useAppStore((s) => s.members)
  const currentUserId = useAppStore((s) => s.currentUserId)
  const currentUser = members.find((m) => m.id === currentUserId) || members[0]

  const mode = useThemeStore((s) => s.mode)
  const toggleMode = useThemeStore((s) => s.toggleMode)

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] bg-[var(--bg-app)]/90 backdrop-blur-md px-4 sm:px-6 py-3.5">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate font-display text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
            {title}
          </h1>
          {subtitle && (
            <p className="truncate text-xs text-[var(--text-muted)]">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5 flex-1 sm:flex-initial justify-end">
        {/* Global Search */}
        <div className="relative w-full max-w-[240px] sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks, boards..."
            aria-label="Search tasks and boards"
            className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] py-1.5 pl-8 pr-7 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary-strong)] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Light / Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleMode}
          aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          title={mode === 'light' ? 'Dark mode' : 'Light mode'}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
        >
          {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

        {/* Notifications Dropdown */}
        <Dropdown
          align="right"
          trigger={
            <button
              type="button"
              aria-label="Recent notifications"
              className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Bell className="h-4 w-4" />
              {activities.length > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#E38598]" />
              )}
            </button>
          }
        >
          <div className="w-72 p-2">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-[var(--border-soft)]">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Recent Updates
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                {activities.length} total
              </span>
            </div>
            <div className="mt-2 max-h-60 overflow-y-auto flex flex-col gap-1.5">
              {activities.slice(0, 5).map((act) => (
                <div
                  key={act.id}
                  className="rounded-xl bg-[var(--bg-surface-soft)] px-2.5 py-2 text-xs"
                >
                  <p className="text-[var(--text-primary)] leading-snug">{act.message}</p>
                  <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                    {formatRelativeTime(act.timestamp)}
                  </p>
                </div>
              ))}
              {activities.length === 0 && (
                <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                  Quiet for now ✨
                </p>
              )}
            </div>
          </div>
        </Dropdown>

        {/* Profile Avatar */}
        <button
          type="button"
          onClick={() => navigate('/settings')}
          title="Profile & Settings"
          className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary-strong)]"
        >
          <Avatar member={currentUser} size="md" />
        </button>
      </div>
    </header>
  )
}
