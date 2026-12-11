import { isColumnDone } from './taskUtils'

export const getBoardStats = (boardId, columns = [], tasks = []) => {
  const boardColumns = columns.filter((c) => c.boardId === boardId)
  const boardTasks = tasks.filter((t) => t.boardId === boardId)
  const doneColumnIds = new Set(boardColumns.filter(isColumnDone).map((c) => c.id))
  const completedCount = boardTasks.filter((t) => doneColumnIds.has(t.columnId)).length
  const totalCount = boardTasks.length
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  return {
    totalTasks: totalCount,
    completedTasks: completedCount,
    progress,
    columnCount: boardColumns.length,
  }
}
