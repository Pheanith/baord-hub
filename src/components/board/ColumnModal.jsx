import { useState } from 'react'
import { PASTEL_PALETTE } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { Button } from '../common/Button'
import { Input } from '../common/Input'
import { Modal } from '../common/Modal'

function ColumnModalForm({ boardId, column, onClose }) {
  const createColumn = useAppStore((s) => s.createColumn)
  const updateColumn = useAppStore((s) => s.updateColumn)

  const [title, setTitle] = useState(column?.title || '')
  const [color, setColor] = useState(column?.color || 'sky')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please enter a column title.')
      return
    }
    if (column) {
      updateColumn(column.id, { title: title.trim(), color })
    } else {
      createColumn(boardId, { title, color })
    }
    onClose?.()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="col-title-input"
        label="Column Title"
        placeholder="e.g., Review, Blocked, Ideas..."
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
          setError('')
        }}
        error={error}
        autoFocus
      />

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Pastel Accent
        </span>
        <div className="flex flex-wrap gap-2">
          {PASTEL_PALETTE.map((item) => {
            const selected = color === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setColor(item.id)}
                title={item.name}
                style={{ backgroundColor: item.bg }}
                className={`h-8 w-8 rounded-full border-2 transition-transform ${
                  selected
                    ? 'scale-110 border-[var(--text-primary)] shadow-xs'
                    : 'border-white/70 hover:scale-105'
                }`}
              />
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="blush">
          {column ? 'Save Column' : 'Add Column'}
        </Button>
      </div>
    </form>
  )
}

export function ColumnModal({ isOpen, onClose, boardId, column = null }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={column ? 'Edit Column' : 'New Column'}
      maxWidth="max-w-sm"
    >
      {isOpen && (
        <ColumnModalForm
          key={column?.id || 'new'}
          boardId={boardId}
          column={column}
          onClose={onClose}
        />
      )}
    </Modal>
  )
}
