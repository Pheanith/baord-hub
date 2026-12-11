import { PRIORITY_ORDER } from '../constants/priorities'
import { isTaskDueSoon, isTaskOverdue } from './dateUtils'

export const isColumnDone = (column) => {
  if (!column) return false
  const title = column.title.toLowerCase()
  return title.includes('done') || title.includes('complete')
}

export const isColumnInProgress = (column) => {
  if (!column) return false
  const title = column.title.toLowerCase()
  return title.includes('progress') || title.includes('working') || title.includes('review')
}

export const getChecklistProgress = (subtasks = []) => {
  if (!subtasks || subtasks.length === 0) {
    return { total: 0, completed: 0, percent: 0 }
  }
  const completed = subtasks.filter((item) => item.completed).length
  const total = subtasks.length
  return {
    total,
    completed,
    percent: Math.round((completed / total) * 100),
  }
}

export const filterTasks = (tasks, filters = {}, columns = [], labels = []) => {
  const {
    search = '',
    priority = 'all',
    status = 'all',
    assigneeId = 'all',
    labelId = 'all',
    boardId = 'all',
    dueDate = 'all',
  } = filters

  const query = search.trim().toLowerCase()
  const columnMap = new Map(columns.map((col) => [col.id, col]))
  const labelMap = new Map(labels.map((lbl) => [lbl.id, lbl]))

  return tasks.filter((task) => {
    if (boardId !== 'all' && task.boardId !== boardId) return false
    if (priority !== 'all' && task.priority !== priority) return false
    if (status !== 'all' && task.columnId !== status) return false
    if (assigneeId !== 'all') {
      if (assigneeId === 'unassigned' && task.assigneeId) return false
      if (assigneeId !== 'unassigned' && task.assigneeId !== assigneeId) return false
    }
    if (labelId !== 'all' && !(task.labelIds || []).includes(labelId)) return false

    const col = columnMap.get(task.columnId)
    const done = isColumnDone(col)

    if (dueDate !== 'all') {
      if (dueDate === 'overdue' && !isTaskOverdue(task.dueDate, done)) return false
      if (dueDate === 'soon' && !isTaskDueSoon(task.dueDate, 4, done)) return false
      if (dueDate === 'no-date' && task.dueDate) return false
      if (dueDate === 'has-date' && !task.dueDate) return false
    }

    if (query) {
      const titleMatch = task.title?.toLowerCase().includes(query)
      const descMatch = task.description?.toLowerCase().includes(query)
      const labelMatch = (task.labelIds || []).some((id) =>
        labelMap.get(id)?.name?.toLowerCase().includes(query)
      )
      if (!titleMatch && !descMatch && !labelMatch) return false
    }

    return true
  })
}

export const sortTasks = (tasks, sortBy = 'order') => {
  const list = [...tasks]
  switch (sortBy) {
    case 'priority':
      return list.sort(
        (a, b) => (PRIORITY_ORDER[b.priority] || 0) - (PRIORITY_ORDER[a.priority] || 0)
      )
    case 'dueDate':
      return list.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      })
    case 'createdAt':
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    case 'updatedAt':
      return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    case 'order':
    default:
      return list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  }
}

export const getMyTaskGroup = (columnTitle = '') => {
  const lower = columnTitle.toLowerCase()
  if (lower.includes('done') || lower.includes('complete')) return 'done'
  if (lower.includes('progress') || lower.includes('working') || lower.includes('review')) {
    return 'inProgress'
  }
  return 'todo'
}
