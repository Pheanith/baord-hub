import { useMemo, useState } from 'react'
import { ArrowDownUp, Calendar, CheckSquare, SearchX } from 'lucide-react'
import { getColorOption } from '../../constants/colors'
import { PRIORITY_ORDER } from '../../constants/priorities'
import { useAppStore } from '../../store/useAppStore'
import { formatDate, isTaskOverdue } from '../../utils/dateUtils'
import { getChecklistProgress, isColumnDone } from '../../utils/taskUtils'
import { Avatar } from '../common/Avatar'
import { Badge } from '../common/Badge'
import { EmptyState } from '../common/EmptyState'
import { TaskLabels } from './TaskLabels'
import { TaskPriority } from './TaskPriority'

function ThButton({ field, label, onSort }) {
  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-1 text-left text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)]"
    >
      {label}
      <ArrowDownUp className="h-3 w-3 opacity-60" />
    </button>
  )
}

export function TaskList({ tasks, columns, onSelectTask }) {
  const members = useAppStore((s) => s.members)
  const updateTask = useAppStore((s) => s.updateTask)

  const [sortField, setSortField] = useState('order')
  const [sortDir, setSortDir] = useState('asc')

  const columnMap = useMemo(() => new Map(columns.map((c) => [c.id, c])), [columns])
  const memberMap = useMemo(() => new Map(members.map((m) => [m.id, m])), [members])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const sortedTasks = useMemo(() => {
    const list = [...tasks]
    const dir = sortDir === 'asc' ? 1 : -1

    list.sort((a, b) => {
      if (sortField === 'title') {
        return a.title.localeCompare(b.title) * dir
      }
      if (sortField === 'status') {
        const colA = columnMap.get(a.columnId)?.title || ''
        const colB = columnMap.get(b.columnId)?.title || ''
        return colA.localeCompare(colB) * dir
      }
      if (sortField === 'priority') {
        return ((PRIORITY_ORDER[a.priority] || 0) - (PRIORITY_ORDER[b.priority] || 0)) * dir
      }
      if (sortField === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return (new Date(a.dueDate) - new Date(b.dueDate)) * dir
      }
      return ((a.order ?? 0) - (b.order ?? 0)) * dir
    })
    return list
  }, [tasks, sortField, sortDir, columnMap])

  if (sortedTasks.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="Hmm, couldn't find anything."
        description="Try adjusting your search or clearing active filters."
      />
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--border-soft)] bg-[var(--bg-surface-soft)]">
            <th className="px-4 py-3">
              <ThButton field="title" label="Task" onSort={handleSort} />
            </th>
            <th className="px-4 py-3">
              <ThButton field="status" label="Status" onSort={handleSort} />
            </th>
            <th className="px-4 py-3">
              <ThButton field="priority" label="Priority" onSort={handleSort} />
            </th>
            <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Assignee
            </th>
            <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Labels
            </th>
            <th className="px-4 py-3">
              <ThButton field="dueDate" label="Due Date" onSort={handleSort} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-soft)]">
          {sortedTasks.map((task) => {
            const col = columnMap.get(task.columnId)
            const colPalette = getColorOption(col?.color)
            const assignee = memberMap.get(task.assigneeId) || null
            const done = isColumnDone(col)
            const overdue = isTaskOverdue(task.dueDate, done)
            const checklist = getChecklistProgress(task.subtasks)

            return (
              <tr
                key={task.id}
                onClick={() => onSelectTask?.(task)}
                className="cursor-pointer transition-colors hover:bg-[var(--bg-hover)]/60"
              >
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {task.title}
                    </span>
                    {checklist.total > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                        <CheckSquare className="h-3 w-3" />
                        {checklist.completed}/{checklist.total} subtasks
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <select
                    aria-label={`Change status for ${task.title}`}
                    value={task.columnId}
                    onChange={(e) => updateTask(task.id, { columnId: e.target.value })}
                    style={{
                      backgroundColor: colPalette.soft,
                      color: colPalette.text,
                    }}
                    className="rounded-full px-2.5 py-1 text-xs font-semibold border border-[var(--border-soft)] focus:outline-none"
                  >
                    {columns
                      .filter((c) => c.boardId === task.boardId)
                      .sort((a, b) => a.order - b.order)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <TaskPriority priority={task.priority} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Avatar member={assignee} size="sm" />
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      {assignee ? assignee.name : 'Unassigned'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <TaskLabels labelIds={task.labelIds} maxVisible={2} />
                </td>
                <td className="px-4 py-3">
                  {task.dueDate ? (
                    <Badge
                      bg={overdue ? '#F8E1E5' : 'var(--bg-surface-soft)'}
                      text={overdue ? '#9A3A4F' : 'var(--text-secondary)'}
                    >
                      <Calendar className="h-3 w-3" />
                      {formatDate(task.dueDate)}
                    </Badge>
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">—</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
