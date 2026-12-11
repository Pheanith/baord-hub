import { useState } from 'react'
import { PASTEL_PALETTE } from '../../constants/colors'
import { BOARD_TEMPLATES } from '../../constants/defaultColumns'
import { useAppStore } from '../../store/useAppStore'
import { Button } from '../common/Button'
import { Input, Textarea } from '../common/Input'
import { Modal } from '../common/Modal'

function BoardModalForm({ board, onClose, onSaved }) {
  const createBoard = useAppStore((s) => s.createBoard)
  const updateBoard = useAppStore((s) => s.updateBoard)

  const [name, setName] = useState(board?.name || '')
  const [description, setDescription] = useState(board?.description || '')
  const [color, setColor] = useState(board?.color || 'blush')
  const [templateId, setTemplateId] = useState('general')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please give your board a name.')
      return
    }

    if (board) {
      updateBoard(board.id, {
        name: name.trim(),
        description: description.trim(),
        color,
      })
      onSaved?.(board)
    } else {
      const created = createBoard({ name, description, color, templateId })
      onSaved?.(created)
    }
    onClose?.()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="board-name-input"
        label="Board Name"
        placeholder="e.g., Cozy Sprint, Product Launch..."
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          setError('')
        }}
        error={error}
        autoFocus
      />

      <Textarea
        id="board-desc-input"
        label="Description"
        placeholder="What is this board about?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
      />

      {/* Color picker */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Board Accent Color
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

      {/* Template selector (only on create) */}
      {!board && (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Starting Template
          </span>
          <div className="grid grid-cols-1 gap-2">
            {BOARD_TEMPLATES.map((tpl) => {
              const active = templateId === tpl.id
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateId(tpl.id)}
                  className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[var(--accent-primary-strong)] bg-[var(--accent-secondary-soft)]/50'
                      : 'border-[var(--border-soft)] bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {tpl.name}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {tpl.description}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="blush">
          {board ? 'Save Changes' : 'Create Board'}
        </Button>
      </div>
    </form>
  )
}

export function BoardModal({ isOpen, onClose, board = null, onSaved }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={board ? 'Edit Board' : 'Create New Board'}
      subtitle={board ? 'Update board details and color.' : "Let's start something lovely."}
      maxWidth="max-w-lg"
    >
      {isOpen && (
        <BoardModalForm
          key={board?.id || 'new'}
          board={board}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </Modal>
  )
}
