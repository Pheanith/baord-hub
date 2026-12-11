import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Calendar, CheckSquare } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { formatDate, isTaskOverdue } from '../../utils/dateUtils'
import { getChecklistProgress, isColumnDone } from '../../utils/taskUtils'
import { Avatar } from '../common/Avatar'
import { TaskLabels } from './TaskLabels'
import { TaskPriority } from './TaskPriority'

export function TaskCard({ task, onClick, isOverlay = false }) {
  const members = useAppStore((s) => s.members)
  const columns = useAppStore((s) => s.columns)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'task',
      task,
    },
    disabled: isOverlay,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const assignee = members.find((m) => m.id === task.assigneeId) || null
  const col = columns.find((c) => c.id === task.columnId)
  const done = isColumnDone(col)
  const overdue = isTaskOverdue(task.dueDate, done)
  const checklist = getChecklistProgress(task.subtasks)

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => {
        if (!isDragging) onClick?.(task)
      }}
      className={`group rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3.5 transition-all duration-150 select-none ${
        isOverlay
          ? 'rotate-2 shadow-[var(--shadow-drag)] ring-2 ring-[var(--accent-primary-strong)]/40 cursor-grabbing'
          : isDragging
          ? 'opacity-35 shadow-none'
          : 'shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)] cursor-grab active:cursor-grabbing'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <TaskPriority priority={task.priority} />
        <Avatar member={assignee} size="xs" />
      </div>

      <h4 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)] leading-snug line-clamp-2">
        {task.title}
      </h4>

      <div className="mt-2">
        <TaskLabels labelIds={task.labelIds} maxVisible={3} />
      </div>

      {(task.dueDate || checklist.total > 0) && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-2.5 text-[11px] font-medium">
          {task.dueDate ? (
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 ${
                overdue
                  ? 'bg-[#F8E1E5] text-[#9A3A4F] font-semibold'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              <Calendar className="h-3 w-3" />
              {formatDate(task.dueDate)}
            </span>
          ) : (
            <span />
          )}

          {checklist.total > 0 && (
            <span
              className={`inline-flex items-center gap-1 ${
                checklist.completed === checklist.total
                  ? 'text-[#639460] font-semibold'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              <CheckSquare className="h-3 w-3" />
              {checklist.completed}/{checklist.total}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
