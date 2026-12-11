import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { PASTEL_PALETTE, getColorOption } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Input } from '../common/Input'

export function LabelsSettings() {
  const labels = useAppStore((s) => s.labels)
  const createLabel = useAppStore((s) => s.createLabel)
  const updateLabel = useAppStore((s) => s.updateLabel)
  const deleteLabel = useAppStore((s) => s.deleteLabel)

  const [name, setName] = useState('')
  const [color, setColor] = useState('blush')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    createLabel({ name, color })
    setName('')
  }

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
        Workspace Labels
      </h2>
      <p className="text-xs text-[var(--text-muted)] mt-0.5 mb-4">
        Customize pastel tags for organizing tasks.
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {labels.map((label) => {
          const palette = getColorOption(label.color)
          return (
            <div
              key={label.id}
              className="flex items-center gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-1.5"
            >
              <Badge bg={palette.bg} text={palette.text}>
                {label.name}
              </Badge>
              <select
                aria-label={`Color for ${label.name}`}
                value={label.color}
                onChange={(e) => updateLabel(label.id, { color: e.target.value })}
                className="bg-transparent text-xs text-[var(--text-muted)] focus:outline-none"
              >
                {PASTEL_PALETTE.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => deleteLabel(label.id)}
                aria-label={`Delete label ${label.name}`}
                className="text-[var(--text-muted)] hover:text-[#B84C63]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )
        })}
      </div>

      <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[180px]">
          <Input
            id="new-label-name"
            label="New Label"
            placeholder="e.g., Sprint, Urgent, UI..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <select
          aria-label="New label color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none"
        >
          {PASTEL_PALETTE.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <Button type="submit" variant="secondary">
          <Plus className="h-4 w-4" />
          Add Label
        </Button>
      </form>
    </section>
  )
}
