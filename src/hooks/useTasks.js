import { useMemo } from 'react'
import { useAppStore } from '../store/useAppStore'
import { filterTasks, isColumnDone, isColumnInProgress, sortTasks } from '../utils/taskUtils'
import { isTaskOverdue } from '../utils/dateUtils'

export const useTasks = (filters = {}, sortBy = 'order') => {
  const tasks = useAppStore((s) => s.tasks)
  const columns = useAppStore((s) => s.columns)
  const labels = useAppStore((s) => s.labels)

  const filteredTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filters, columns, labels)
    return sortTasks(filtered, sortBy)
  }, [tasks, filters, columns, labels, sortBy])

  const summary = useMemo(() => {
    const columnMap = new Map(columns.map((c) => [c.id, c]))
    let completed = 0
    let inProgress = 0
    let overdue = 0

    for (const task of tasks) {
      const col = columnMap.get(task.columnId)
      const done = isColumnDone(col)
      if (done) completed += 1
      else if (isColumnInProgress(col)) inProgress += 1
      if (isTaskOverdue(task.dueDate, done)) overdue += 1
    }

    return {
      total: tasks.length,
      completed,
      inProgress,
      overdue,
    }
  }, [tasks, columns])

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    summary,
  }
}
