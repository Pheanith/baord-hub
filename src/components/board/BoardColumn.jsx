import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import {
  ArrowLeft,
  ArrowRight,
  Edit3,
  MoreHorizontal,
  Plus,
  Trash2,
} from 'lucide-react'
import { getColorOption } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { Dropdown } from '../common/Dropdown'
import { TaskCard } from '../task/TaskCard'

export function BoardColumn({
  column,
  tasks,
  isFirst,
  isLast,
  onAddTask,
  onEditColumn,
  onSelectTask,
}) {
  const moveColumn = useAppStore((s) => s.moveColumn)
  const deleteColumn = useAppStore((s) => s.deleteColumn)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: {
      type: 'column',
      column,
    },
  })

  const palette = getColorOption(column.color)
  const taskIds = tasks.map((t) => t.id)

  return (
    <>
      <div
        className={`flex w-[300px] shrink-0 flex-col rounded-2xl border transition-colors duration-150 ${
          isOver
            ? 'border-[var(--accent-primary-strong)] bg-[var(--accent-secondary-soft)]/35 ring-2 ring-[var(--accent-primary-strong)]/25'
            : 'border-[var(--border-soft)] bg-[var(--bg-column)]'
        }`}
      >
        {/* Top pastel accent strip */}
        <div
          className="h-1.5 w-full rounded-t-2xl"
          style={{ backgroundColor: palette.bg }}
        />

        {/* Column Header */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: palette.bg }}
            />
            <h3 className="truncate font-display text-sm font-extrabold text-[var(--text-primary)]">
              {column.title}
            </h3>
            <span className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-muted)] border border-[var(--border-soft)]">
              {tasks.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onAddTask?.(column.id)}
              title={`Add task to ${column.title}`}
              aria-label={`Add task to ${column.title}`}
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>

            <Dropdown
              align="right"
              trigger={
                <button
                  type="button"
                  aria-label={`Column options for ${column.title}`}
                  className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              }
            >
              <div className="flex flex-col gap-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => onEditColumn?.(column)}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Rename & Color
                </button>
                {!isFirst && (
                  <button
                    type="button"
                    onClick={() => moveColumn(column.boardId, column.id, 'left')}
                    className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Move Left
                  </button>
                )}
                {!isLast && (
                  <button
                    type="button"
                    onClick={() => moveColumn(column.boardId, column.id, 'right')}
                    className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    Move Right
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[#B84C63] hover:bg-[#F8E1E5]/60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete Column
                </button>
              </div>
            </Dropdown>
          </div>
        </div>

        {/* Task List */}
        <div
          ref={setNodeRef}
          className="flex flex-1 flex-col gap-2.5 px-3 pb-3 min-h-[140px]"
        >
          <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onSelectTask?.(task)}
              />
            ))}
          </SortableContext>

          {tasks.length === 0 && (
            <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-[var(--border-soft)]/90 py-8 px-3 text-center">
              <p className="text-xs text-[var(--text-muted)]">
                Nothing here for now.
              </p>
            </div>
          )}
        </div>

        {/* Footer quick add */}
        <button
          type="button"
          onClick={() => onAddTask?.(column.id)}
          className="mx-3 mb-3 flex items-center justify-center gap-1.5 rounded-xl border border-transparent py-1.5 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--border-soft)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Add task
        </button>
      </div>

      <ConfirmDialog
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => deleteColumn(column.id)}
        title={`Delete "${column.title}"?`}
        message="All tasks inside this column will also be removed."
        confirmLabel="Delete Column"
      />
    </>
  )
}
