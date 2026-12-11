import { useState } from 'react'
import { Calendar, Edit3, Heart, Trash2 } from 'lucide-react'
import { getColorOption } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { formatDate } from '../../utils/dateUtils'
import { Button } from '../common/Button'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { BoardSwitcher } from './BoardSwitcher'

export function BoardHeader({ board, onEditBoard, onCreateBoard }) {
  const toggleFavoriteBoard = useAppStore((s) => s.toggleFavoriteBoard)
  const deleteBoard = useAppStore((s) => s.deleteBoard)
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (!board) return null

  const palette = getColorOption(board.color)
  const { totalTasks, completedTasks, progress } = board.stats

  return (
    <>
      <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-4 sm:p-5 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <BoardSwitcher activeBoard={board} onCreateBoard={onCreateBoard} />
              <button
                type="button"
                onClick={() => toggleFavoriteBoard(board.id)}
                aria-label={board.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                title={board.isFavorite ? 'Favorited' : 'Add to favorites'}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
                  board.isFavorite
                    ? 'border-[#E9B1BD] bg-[#F8E1E5] text-[#C24F6A]'
                    : 'border-[var(--border-soft)] bg-[var(--bg-surface-soft)] text-[var(--text-muted)] hover:text-[#C24F6A]'
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  fill={board.isFavorite ? 'currentColor' : 'none'}
                />
              </button>
              <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                <Calendar className="h-3.5 w-3.5" />
                Created {formatDate(board.createdAt)}
              </span>
            </div>

            {board.description && (
              <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
                {board.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => onEditBoard?.(board)}>
              <Edit3 className="h-3.5 w-3.5" />
              Edit Board
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmDelete(true)}
              aria-label="Delete board"
              className="text-[var(--text-muted)] hover:text-[#B84C63]"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%`, backgroundColor: palette.bg }}
            />
          </div>
          <span className="text-xs font-semibold text-[var(--text-secondary)] whitespace-nowrap">
            {completedTasks}/{totalTasks} done ({progress}%)
          </span>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => deleteBoard(board.id)}
        title="Delete this board?"
        message={`"${board.name}" and all of its columns and tasks will be permanently removed.`}
        confirmLabel="Delete Board"
      />
    </>
  )
}
