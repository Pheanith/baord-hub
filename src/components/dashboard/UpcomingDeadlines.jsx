import { Calendar, Coffee } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'
import { formatDate, isTaskOverdue } from '../../utils/dateUtils'
import { isColumnDone } from '../../utils/taskUtils'
import { Badge } from '../common/Badge'
import { EmptyState } from '../common/EmptyState'

export function UpcomingDeadlines() {
  const navigate = useNavigate()
  const tasks = useAppStore((s) => s.tasks)
  const boards = useAppStore((s) => s.boards)
  const columns = useAppStore((s) => s.columns)
  const setActiveBoard = useAppStore((s) => s.setActiveBoard)

  const boardMap = new Map(boards.map((b) => [b.id, b]))
  const colMap = new Map(columns.map((c) => [c.id, c]))

  const upcoming = tasks
    .filter((t) => {
      if (!t.dueDate) return false
      const col = colMap.get(t.columnId)
      return !isColumnDone(col)
    })
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 6)

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <h2 className="font-display text-base font-extrabold text-[var(--text-primary)] mb-4">
        Upcoming Deadlines
      </h2>

      {upcoming.length === 0 ? (
        <EmptyState
          compact
          icon={Coffee}
          title="You're all caught up. Take a little break."
          description="No pending tasks with due dates right now."
        />
      ) : (
        <div className="flex flex-col gap-2">
          {upcoming.map((task) => {
            const board = boardMap.get(task.boardId)
            const overdue = isTaskOverdue(task.dueDate, false)
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => {
                  if (board) {
                    setActiveBoard(board.id)
                    navigate(`/boards/${board.id}`)
                  }
                }}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3.5 py-2.5 text-left hover:bg-[var(--bg-hover)] transition-colors"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    {task.title}
                  </p>
                  <p className="truncate text-[11px] text-[var(--text-muted)]">
                    {board?.name || 'Workspace'}
                  </p>
                </div>
                <Badge
                  bg={overdue ? '#F8E1E5' : 'var(--bg-surface)'}
                  text={overdue ? '#9A3A4F' : 'var(--text-secondary)'}
                >
                  <Calendar className="h-3 w-3" />
                  {formatDate(task.dueDate)}
                </Badge>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
