import { RotateCcw } from 'lucide-react'
import { PRIORITY_LIST } from '../../constants/priorities'
import { useAppStore } from '../../store/useAppStore'
import { Button } from '../common/Button'

export function TaskFilters({
  filters,
  onChange,
  onClear,
  sortBy,
  onSortChange,
  boardColumns = [],
  showBoardFilter = false,
}) {
  const members = useAppStore((s) => s.members)
  const labels = useAppStore((s) => s.labels)
  const boards = useAppStore((s) => s.boards)

  const hasActiveFilters =
    filters.priority !== 'all' ||
    filters.status !== 'all' ||
    filters.assigneeId !== 'all' ||
    filters.labelId !== 'all' ||
    filters.dueDate !== 'all' ||
    (showBoardFilter && filters.boardId !== 'all')

  const selectClass =
    'rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--accent-primary-strong)] focus:outline-none'

  return (
    <div className="flex flex-wrap items-center gap-2">
      {showBoardFilter && (
        <select
          aria-label="Filter by board"
          value={filters.boardId || 'all'}
          onChange={(e) => onChange({ ...filters, boardId: e.target.value })}
          className={selectClass}
        >
          <option value="all">All Boards</option>
          {boards.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      )}

      {boardColumns.length > 0 && (
        <select
          aria-label="Filter by status"
          value={filters.status || 'all'}
          onChange={(e) => onChange({ ...filters, status: e.target.value })}
          className={selectClass}
        >
          <option value="all">All Columns</option>
          {boardColumns.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      )}

      <select
        aria-label="Filter by priority"
        value={filters.priority || 'all'}
        onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        className={selectClass}
      >
        <option value="all">All Priorities</option>
        {PRIORITY_LIST.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by assignee"
        value={filters.assigneeId || 'all'}
        onChange={(e) => onChange({ ...filters, assigneeId: e.target.value })}
        className={selectClass}
      >
        <option value="all">All Assignees</option>
        <option value="unassigned">Unassigned</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by label"
        value={filters.labelId || 'all'}
        onChange={(e) => onChange({ ...filters, labelId: e.target.value })}
        className={selectClass}
      >
        <option value="all">All Labels</option>
        {labels.map((l) => (
          <option key={l.id} value={l.id}>
            {l.name}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by due date"
        value={filters.dueDate || 'all'}
        onChange={(e) => onChange({ ...filters, dueDate: e.target.value })}
        className={selectClass}
      >
        <option value="all">Any Due Date</option>
        <option value="overdue">Overdue</option>
        <option value="soon">Due Soon (4d)</option>
        <option value="has-date">Has Due Date</option>
        <option value="no-date">No Due Date</option>
      </select>

      {onSortChange && (
        <select
          aria-label="Sort tasks"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className={selectClass}
        >
          <option value="order">Sort: Manual Order</option>
          <option value="priority">Sort: Priority</option>
          <option value="dueDate">Sort: Due Date</option>
          <option value="createdAt">Sort: Created</option>
          <option value="updatedAt">Sort: Recently Updated</option>
        </select>
      )}

      {hasActiveFilters && (
        <Button variant="ghost" size="xs" onClick={onClear}>
          <RotateCcw className="h-3 w-3" />
          Clear filters
        </Button>
      )}
    </div>
  )
}
