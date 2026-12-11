import { ChevronDown, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getColorOption } from '../../constants/colors'
import { useBoards } from '../../hooks/useBoards'
import { useAppStore } from '../../store/useAppStore'
import { Dropdown } from '../common/Dropdown'

export function BoardSwitcher({ activeBoard, onCreateBoard }) {
  const navigate = useNavigate()
  const { boards } = useBoards()
  const setActiveBoard = useAppStore((s) => s.setActiveBoard)

  if (!activeBoard) return null
  const activeColor = getColorOption(activeBoard.color)

  return (
    <Dropdown
      align="left"
      trigger={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
        >
          <span
            className="h-2.5 w-2.5 rounded-full shrink-0"
            style={{ backgroundColor: activeColor.bg }}
          />
          <span className="max-w-[180px] truncate">{activeBoard.name}</span>
          <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
        </button>
      }
    >
      <div className="w-60 p-1">
        <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Switch Board
        </p>
        <div className="mt-1 flex flex-col gap-0.5 max-h-60 overflow-y-auto">
          {boards.map((board) => {
            const c = getColorOption(board.color)
            const isActive = board.id === activeBoard.id
            return (
              <button
                key={board.id}
                type="button"
                onClick={() => {
                  setActiveBoard(board.id)
                  navigate(`/boards/${board.id}`)
                }}
                className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-primary)]/60 font-bold text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: c.bg }}
                  />
                  <span className="truncate">{board.name}</span>
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {board.stats.totalTasks}
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-1.5 border-t border-[var(--border-soft)] pt-1.5">
          <button
            type="button"
            onClick={onCreateBoard}
            className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Create New Board
          </button>
        </div>
      </div>
    </Dropdown>
  )
}
