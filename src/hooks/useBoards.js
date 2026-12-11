import { useMemo } from 'react'
import { useAppStore } from '../store/useAppStore'
import { getBoardStats } from '../utils/boardUtils'

export const useBoards = () => {
  const boards = useAppStore((s) => s.boards)
  const columns = useAppStore((s) => s.columns)
  const tasks = useAppStore((s) => s.tasks)
  const activeBoardId = useAppStore((s) => s.activeBoardId)
  const preferredBoardViews = useAppStore((s) => s.preferredBoardViews)

  const boardsWithStats = useMemo(
    () =>
      boards.map((board) => ({
        ...board,
        stats: getBoardStats(board.id, columns, tasks),
      })),
    [boards, columns, tasks]
  )

  const favoriteBoards = useMemo(
    () => boardsWithStats.filter((b) => b.isFavorite),
    [boardsWithStats]
  )

  const recentBoards = useMemo(
    () =>
      [...boardsWithStats].sort(
        (a, b) =>
          new Date(b.lastOpenedAt || b.createdAt) -
          new Date(a.lastOpenedAt || a.createdAt)
      ),
    [boardsWithStats]
  )

  const activeBoard = useMemo(
    () => boardsWithStats.find((b) => b.id === activeBoardId) || boardsWithStats[0] || null,
    [boardsWithStats, activeBoardId]
  )

  return {
    boards: boardsWithStats,
    favoriteBoards,
    recentBoards,
    activeBoard,
    preferredBoardViews,
  }
}
