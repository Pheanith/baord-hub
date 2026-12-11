import { useState } from 'react'
import { Calendar, Clock, Tag, Trash2 } from 'lucide-react'
import { getColorOption } from '../../constants/colors'
import { PRIORITY_LIST } from '../../constants/priorities'
import { useAppStore } from '../../store/useAppStore'
import { formatDateTime, toDateInputValue } from '../../utils/dateUtils'
import { Button } from '../common/Button'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { Modal } from '../common/Modal'
import { TaskChecklist } from './TaskChecklist'

function TaskModalContent({ task, onClose }) {
  const columns = useAppStore((s) => s.columns)
  const members = useAppStore((s) => s.members)
  const labels = useAppStore((s) => s.labels)
  const updateTask = useAppStore((s) => s.updateTask)
  const deleteTask = useAppStore((s) => s.deleteTask)

  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')
  const [confirmDelete, setConfirmDelete] = useState(false)

  const boardColumns = columns
    .filter((c) => c.boardId === task.boardId)
    .sort((a, b) => a.order - b.order)

  const handleSaveText = () => {
    if (!title.trim()) {
      setTitle(task.title)
      return
    }
    if (title.trim() !== task.title || description !== (task.description || '')) {
      updateTask(task.id, {
        title: title.trim(),
        description,
      })
    }
  }

  const toggleLabel = (labelId) => {
    const current = task.labelIds || []
    const next = current.includes(labelId)
      ? current.filter((id) => id !== labelId)
      : [...current, labelId]
    updateTask(task.id, { labelIds: next })
  }

  return (
    <>
      <div className="flex flex-col gap-5">
        {/* Title */}
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSaveText}
            aria-label="Task title"
            className="w-full rounded-xl border border-transparent bg-transparent px-2 py-1 font-display text-lg font-extrabold text-[var(--text-primary)] hover:border-[var(--border-soft)] focus:border-[var(--accent-primary-strong)] focus:bg-[var(--bg-surface-soft)] focus:outline-none"
          />
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] p-3.5">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Status
            </label>
            <select
              value={task.columnId}
              onChange={(e) => updateTask(task.id, { columnId: e.target.value })}
              className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
            >
              {boardColumns.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Priority
            </label>
            <select
              value={task.priority}
              onChange={(e) => updateTask(task.id, { priority: e.target.value })}
              className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
            >
              {PRIORITY_LIST.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Assignee
            </label>
            <select
              value={task.assigneeId || ''}
              onChange={(e) => updateTask(task.id, { assigneeId: e.target.value })}
              className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
            >
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)] flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Due Date
            </label>
            <input
              type="date"
              value={toDateInputValue(task.dueDate)}
              onChange={(e) =>
                updateTask(task.id, {
                  dueDate: e.target.value
                    ? new Date(`${e.target.value}T12:00:00`).toISOString()
                    : '',
                })
              }
              className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={handleSaveText}
            placeholder="Add more details, links, or acceptance criteria..."
            className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary-strong)] focus:bg-[var(--bg-surface)] focus:outline-none"
          />
        </div>

        {/* Labels */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5" /> Labels
          </span>
          <div className="flex flex-wrap gap-1.5">
            {labels.map((label) => {
              const selected = (task.labelIds || []).includes(label.id)
              const palette = getColorOption(label.color)
              return (
                <button
                  key={label.id}
                  type="button"
                  onClick={() => toggleLabel(label.id)}
                  style={{
                    backgroundColor: selected ? palette.bg : 'var(--bg-surface-soft)',
                    color: selected ? palette.text : 'var(--text-secondary)',
                    borderColor: selected ? palette.border : 'var(--border-soft)',
                  }}
                  className="rounded-full border px-3 py-1 text-xs font-semibold transition-all hover:brightness-95"
                >
                  {selected ? `✓ ${label.name}` : label.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Checklist */}
        <TaskChecklist
          subtasks={task.subtasks || []}
          onChange={(subtasks) => updateTask(task.id, { subtasks })}
        />

        {/* Footer metadata & actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-4">
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" />
            <span>Last updated {formatDateTime(task.updatedAt)}</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Task
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                handleSaveText()
                onClose?.()
              }}
            >
              Done
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          deleteTask(task.id)
          onClose?.()
        }}
        title="Delete this task?"
        message={`"${task.title}" will be permanently removed from this board.`}
        confirmLabel="Delete Task"
      />
    </>
  )
}

export function TaskModal({ taskId, isOpen, onClose }) {
  const tasks = useAppStore((s) => s.tasks)
  const task = tasks.find((t) => t.id === taskId) || null

  if (!task) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Task Details"
      subtitle={`Created ${formatDateTime(task.createdAt)}`}
      maxWidth="max-w-2xl"
    >
      <TaskModalContent key={task.id} task={task} onClose={onClose} />
    </Modal>
  )
}
