import { useState } from 'react'
import { PRIORITY_LIST } from '../../constants/priorities'
import { useAppStore } from '../../store/useAppStore'
import { Button } from '../common/Button'
import { Input, Textarea } from '../common/Input'

export function TaskForm({ boardId, columnId, onCreated, onCancel }) {
  const createTask = useAppStore((s) => s.createTask)
  const members = useAppStore((s) => s.members)
  const currentUserId = useAppStore((s) => s.currentUserId)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [assigneeId, setAssigneeId] = useState(currentUserId || '')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please enter a task title.')
      return
    }
    const created = createTask({
      boardId,
      columnId,
      title,
      description,
      priority,
      assigneeId,
      dueDate: dueDate ? new Date(`${dueDate}T12:00:00`).toISOString() : '',
    })
    onCreated?.(created)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="new-task-title"
        label="Task Title"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
          setError('')
        }}
        error={error}
        autoFocus
      />

      <Textarea
        id="new-task-desc"
        label="Description"
        placeholder="Add any helpful notes or context..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary-strong)] focus:outline-none"
          >
            {PRIORITY_LIST.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Assignee
          </label>
          <select
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
            className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary-strong)] focus:outline-none"
          >
            <option value="">Unassigned</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <Input
          id="new-task-due"
          type="date"
          label="Due Date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="blush">
          Create Task
        </Button>
      </div>
    </form>
  )
}
