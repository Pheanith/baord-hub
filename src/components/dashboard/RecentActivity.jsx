import { ArrowRightLeft, CheckCircle2, FolderPlus, PenLine, PlusCircle, Sparkles } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { formatRelativeTime } from '../../utils/dateUtils'
import { EmptyState } from '../common/EmptyState'

const ICON_MAP = {
  task_created: { icon: PlusCircle, bg: '#DCECF7', color: '#355064' },
  task_completed: { icon: CheckCircle2, bg: '#D7E5D4', color: '#3B4D3A' },
  task_moved: { icon: ArrowRightLeft, bg: '#F8E1E5', color: '#5B343E' },
  board_created: { icon: FolderPlus, bg: '#E8CFC4', color: '#48434A' },
  task_updated: { icon: PenLine, bg: '#EFE8F8', color: '#46414E' },
}

export function RecentActivity() {
  const activities = useAppStore((s) => s.activities)

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <h2 className="font-display text-base font-extrabold text-[var(--text-primary)] mb-4">
        Recent Activity
      </h2>

      {activities.length === 0 ? (
        <EmptyState
          compact
          icon={Sparkles}
          title="No activity yet"
          description="Your latest updates will appear here as you work."
        />
      ) : (
        <div className="flex flex-col gap-2.5 max-h-[320px] overflow-y-auto pr-1">
          {activities.slice(0, 10).map((act) => {
            const cfg = ICON_MAP[act.type] || ICON_MAP.task_updated
            const Icon = cfg.icon
            return (
              <div
                key={act.id}
                className="flex items-start gap-3 rounded-xl bg-[var(--bg-surface-soft)] px-3 py-2.5"
              >
                <div
                  style={{ backgroundColor: cfg.bg, color: cfg.color }}
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl"
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[var(--text-primary)] leading-snug">
                    {act.message}
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                    {formatRelativeTime(act.timestamp)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
