import { useMemo, useState } from 'react'
import { Calendar, CheckCircle2, CheckSquare, Sparkles } from 'lucide-react'
import { useTasks } from '../hooks/useTasks'
import { useAppStore } from '../store/useAppStore'
import { formatDate, isTaskOverdue } from '../utils/dateUtils'
import { getChecklistProgress, getMyTaskGroup } from '../utils/taskUtils'
import { Badge } from '../components/common/Badge'
import { EmptyState } from '../components/common/EmptyState'
import { TaskFilters } from '../components/task/TaskFilters'
import { TaskModal } from '../components/task/TaskModal'
import { TaskPriority } from '../components/task/TaskPriority'

const DEFAULT_FILTERS = {
  priority: 'all',
  boardId: 'all',
  dueDate: 'all',
  status: 'all',
  assigneeId: 'all',
  labelId: 'all',
}

export function MyTasksPage() {
  const currentUserId = useAppStore((s) => s.currentUserId)
  const boards = useAppStore((s) => s.boards)
  const columns = useAppStore((s) => s.columns)
  const searchQuery = useAppStore((s) => s.searchQuery)

  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [selectedTaskId, setSelectedTaskId] = useState(null)

  const { tasks } = useTasks({
    ...filters,
    assigneeId: currentUserId || 'none',
    search: searchQuery,
  })

  const boardMap = useMemo(() => new Map(boards.map((b) => [b.id, b])), [boards])
  const columnMap = useMemo(() => new Map(columns.map((c) => [c.id, c])), [columns])

  const grouped = useMemo(() => {
    const groups = { todo: [], inProgress: [], done: [] }
    for (const task of tasks) {
      const col = columnMap.get(task.columnId)
      const key = getMyTaskGroup(col?.title || '')
      groups[key].push(task)
    }
    return groups
  }, [tasks, columnMap])

  const sections = [
    { key: 'todo', title: 'To Do', accent: '#DCECF7', items: grouped.todo },
    { key: 'inProgress', title: 'In Progress', accent: '#F8E1E5', items: grouped.inProgress },
    { key: 'done', title: 'Done', accent: '#D7E5D4', items: grouped.done },
  ]

  return (
    <div className="flex flex-col gap-5 max-w-6xl mx-auto">
      <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]">
        <TaskFilters
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters(DEFAULT_FILTERS)}
          showBoardFilter
        />
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No tasks assigned to you right now ✨"
          description="Tasks assigned to your profile will appear here, grouped by status."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          {sections.map((section) => (
            <section
              key={section.key}
              className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-column)] p-3.5"
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: section.accent }}
                  />
                  <h2 className="font-display text-sm font-extrabold text-[var(--text-primary)]">
                    {section.title}
                  </h2>
                </div>
                <span className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-muted)] border border-[var(--border-soft)]">
                  {section.items.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {section.items.map((task) => {
                  const board = boardMap.get(task.boardId)
                  const col = columnMap.get(task.columnId)
                  const overdue = isTaskOverdue(task.dueDate, section.key === 'done')
                  const checklist = getChecklistProgress(task.subtasks)

                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => setSelectedTaskId(task.id)}
                      className="flex flex-col gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3.5 text-left shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)] transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[var(--text-muted)] truncate">
                          {board?.name || 'Board'} • {col?.title || 'Status'}
                        </span>
                        <TaskPriority priority={task.priority} />
                      </div>

                      <p className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                        {task.title}
                      </p>

                      {(task.dueDate || checklist.total > 0) && (
                        <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
                          {task.dueDate ? (
                            <Badge
                              bg={overdue ? '#F8E1E5' : 'var(--bg-surface-soft)'}
                              text={overdue ? '#9A3A4F' : 'var(--text-muted)'}
                            >
                              <Calendar className="h-3 w-3" />
                              {formatDate(task.dueDate)}
                            </Badge>
                          ) : (
                            <span />
                          )}
                          {checklist.total > 0 && (
                            <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                              <CheckSquare className="h-3 w-3" />
                              {checklist.completed}/{checklist.total}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  )
                })}

                {section.items.length === 0 && (
                  <div className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--border-soft)] py-6 text-xs text-[var(--text-muted)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Nothing here for now.
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      <TaskModal
        taskId={selectedTaskId}
        isOpen={Boolean(selectedTaskId)}
        onClose={() => setSelectedTaskId(null)}
      />
    </div>
  )
}
