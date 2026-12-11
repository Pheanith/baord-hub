import { useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'
import { generateId } from '../../utils/idUtils'
import { getChecklistProgress } from '../../utils/taskUtils'
import { Button } from '../common/Button'

export function TaskChecklist({ subtasks = [], onChange }) {
  const [newItem, setNewItem] = useState('')
  const { total, completed, percent } = getChecklistProgress(subtasks)

  const handleAdd = (e) => {
    e.preventDefault()
    const trimmed = newItem.trim()
    if (!trimmed) return
    onChange([
      ...subtasks,
      { id: generateId('sub'), title: trimmed, completed: false },
    ])
    setNewItem('')
  }

  const handleToggle = (id) => {
    onChange(
      subtasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  const handleRemove = (id) => {
    onChange(subtasks.filter((item) => item.id !== id))
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Checklist {total > 0 ? `(${completed}/${total})` : ''}
        </span>
        {total > 0 && (
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            {percent}%
          </span>
        )}
      </div>

      {total > 0 && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
          <div
            className="h-full rounded-full bg-[#92BA8F] transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        {subtasks.map((item) => (
          <div
            key={item.id}
            className="group flex items-center gap-2.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2"
          >
            <button
              type="button"
              onClick={() => handleToggle(item.id)}
              aria-label={item.completed ? 'Mark incomplete' : 'Mark complete'}
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border transition-colors ${
                item.completed
                  ? 'border-[#7FA87C] bg-[#D7E5D4] text-[#384D38]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
              }`}
            >
              {item.completed && <Check className="h-3 w-3" strokeWidth={3} />}
            </button>
            <span
              className={`flex-1 text-sm ${
                item.completed
                  ? 'line-through text-[var(--text-muted)]'
                  : 'text-[var(--text-primary)]'
              }`}
            >
              {item.title}
            </span>
            <button
              type="button"
              onClick={() => handleRemove(item.id)}
              aria-label="Delete subtask"
              className="opacity-0 group-hover:opacity-100 rounded-lg p-1 text-[var(--text-muted)] hover:text-[#B84C63] transition-opacity"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={handleAdd} className="flex items-center gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add a subtask..."
          className="flex-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary-strong)] focus:bg-[var(--bg-surface)] focus:outline-none"
        />
        <Button type="submit" variant="secondary" size="sm">
          <Plus className="h-3.5 w-3.5" />
          Add
        </Button>
      </form>
    </div>
  )
}
