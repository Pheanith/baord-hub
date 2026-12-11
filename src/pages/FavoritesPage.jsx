import { ArrowRight, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getColorOption } from '../constants/colors'
import { useBoards } from '../hooks/useBoards'
import { useAppStore } from '../store/useAppStore'
import { formatDate } from '../utils/dateUtils'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'

export function FavoritesPage() {
  const navigate = useNavigate()
  const { favoriteBoards } = useBoards()
  const setActiveBoard = useAppStore((s) => s.setActiveBoard)
  const toggleFavoriteBoard = useAppStore((s) => s.toggleFavoriteBoard)

  if (favoriteBoards.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-8">
        <EmptyState
          icon={Heart}
          title="No favorite boards yet"
          description="Tap the heart icon on any board to pin it here for quick access."
          action={
            <Button variant="blush" onClick={() => navigate('/boards')}>
              Browse My Boards
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
      {favoriteBoards.map((board) => {
        const palette = getColorOption(board.color)
        const { totalTasks, completedTasks, progress } = board.stats

        return (
          <div
            key={board.id}
            onClick={() => {
              setActiveBoard(board.id)
              navigate(`/boards/${board.id}`)
            }}
            className="group cursor-pointer rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-3.5 w-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: palette.bg }}
                />
                <h3 className="truncate font-display text-base font-extrabold text-[var(--text-primary)]">
                  {board.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFavoriteBoard(board.id)
                }}
                aria-label="Remove from favorites"
                className="rounded-lg p-1 text-[#C24F6A] hover:bg-[#F8E1E5]"
              >
                <Heart className="h-4 w-4" fill="currentColor" />
              </button>
            </div>

            <p className="mt-2 line-clamp-2 text-xs text-[var(--text-secondary)] min-h-[32px]">
              {board.description || 'No description provided.'}
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${progress}%`, backgroundColor: palette.bg }}
                />
              </div>
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {completedTasks}/{totalTasks}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--border-soft)] pt-3 text-xs text-[var(--text-muted)]">
              <span>Created {formatDate(board.createdAt)}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
