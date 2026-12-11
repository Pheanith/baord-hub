import { ArrowRight, FolderHeart, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getColorOption } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { EmptyState } from '../common/EmptyState'

export function RecentBoards({ boards }) {
  const navigate = useNavigate()
  const setActiveBoard = useAppStore((s) => s.setActiveBoard)
  const toggleFavoriteBoard = useAppStore((s) => s.toggleFavoriteBoard)

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
          Recent Boards
        </h2>
        <button
          type="button"
          onClick={() => navigate('/boards')}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {boards.length === 0 ? (
        <EmptyState
          compact
          icon={FolderHeart}
          title="Nothing blooming here yet. Start something lovely! 🌷"
          description="Create your first board from the sidebar to get started."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {boards.slice(0, 6).map((board) => {
            const palette = getColorOption(board.color)
            const { totalTasks, completedTasks, progress } = board.stats
            return (
              <div
                key={board.id}
                onClick={() => {
                  setActiveBoard(board.id)
                  navigate(`/boards/${board.id}`)
                }}
                className="group cursor-pointer rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--bg-surface)] hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: palette.bg }}
                    />
                    <h3 className="truncate font-display text-sm font-extrabold text-[var(--text-primary)]">
                      {board.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleFavoriteBoard(board.id)
                    }}
                    aria-label="Toggle favorite"
                    className={`rounded-lg p-1 transition-colors ${
                      board.isFavorite
                        ? 'text-[#C24F6A]'
                        : 'text-[var(--text-muted)] opacity-0 group-hover:opacity-100 hover:text-[#C24F6A]'
                    }`}
                  >
                    <Heart
                      className="h-3.5 w-3.5"
                      fill={board.isFavorite ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <p className="mt-1.5 line-clamp-2 text-xs text-[var(--text-muted)] min-h-[32px]">
                  {board.description || 'No description yet.'}
                </p>

                <div className="mt-3 flex items-center gap-2.5">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${progress}%`, backgroundColor: palette.bg }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                    {completedTasks}/{totalTasks}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
