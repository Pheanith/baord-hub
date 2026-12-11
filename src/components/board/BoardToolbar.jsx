import { Plus, Columns3 } from 'lucide-react'
import { Button } from '../common/Button'
import { TaskFilters } from '../task/TaskFilters'
import { BoardViewSwitcher } from './BoardViewSwitcher'

export function BoardToolbar({
  view,
  onViewChange,
  onAddTask,
  onAddColumn,
  filters,
  onFiltersChange,
  onClearFilters,
  sortBy,
  onSortChange,
  columns,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)]/80 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <BoardViewSwitcher view={view} onChange={onViewChange} />
          <Button variant="blush" size="sm" onClick={onAddTask}>
            <Plus className="h-3.5 w-3.5" />
            New Task
          </Button>
          {view === 'kanban' && (
            <Button variant="secondary" size="sm" onClick={onAddColumn}>
              <Columns3 className="h-3.5 w-3.5" />
              Add Column
            </Button>
          )}
        </div>
      </div>

      <TaskFilters
        filters={filters}
        onChange={onFiltersChange}
        onClear={onClearFilters}
        sortBy={sortBy}
        onSortChange={onSortChange}
        boardColumns={columns}
      />
    </div>
  )
}
