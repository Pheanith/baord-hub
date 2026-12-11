import { create } from 'zustand'
import { BOARD_TEMPLATES, DEFAULT_COLUMNS } from '../constants/defaultColumns'
import { createDemoData } from '../services/demoDataService'
import { storageService } from '../services/storageService'
import { generateId } from '../utils/idUtils'
import { isColumnDone } from '../utils/taskUtils'

const getInitialPersistedState = () => {
  const loaded = storageService.loadAppState()
  if (loaded) return loaded
  const demo = createDemoData()
  storageService.saveAppState(demo)
  return demo
}

const persistFromState = (state) => {
  storageService.saveAppState({
    currentUserId: state.currentUserId,
    boards: state.boards,
    columns: state.columns,
    tasks: state.tasks,
    labels: state.labels,
    members: state.members,
    activities: state.activities,
    preferredBoardViews: state.preferredBoardViews,
    activeBoardId: state.activeBoardId,
  })
}

const initial = getInitialPersistedState()

export const useAppStore = create((set, get) => ({
  currentUserId: initial.currentUserId,
  boards: initial.boards || [],
  columns: initial.columns || [],
  tasks: initial.tasks || [],
  labels: initial.labels || [],
  members: initial.members || [],
  activities: initial.activities || [],
  preferredBoardViews: initial.preferredBoardViews || {},
  activeBoardId: initial.activeBoardId || initial.boards?.[0]?.id || null,

  // Transient UI state
  searchQuery: '',
  toasts: [],
  celebrationKey: 0,

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  addToast: (message, tone = 'info') => {
    const id = generateId('toast')
    set((state) => ({
      toasts: [...state.toasts.slice(-3), { id, message, tone }],
    }))
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }))
    }, 3400)
  },

  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  triggerCelebration: () =>
    set((state) => ({ celebrationKey: state.celebrationKey + 1 })),

  _recordActivity: (type, message) => {
    const entry = {
      id: generateId('act'),
      type,
      message,
      timestamp: new Date().toISOString(),
    }
    set((state) => {
      const next = { activities: [entry, ...state.activities].slice(0, 25) }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  // --- Board Actions ---
  setActiveBoard: (boardId) => {
    set((state) => {
      const now = new Date().toISOString()
      const boards = state.boards.map((b) =>
        b.id === boardId ? { ...b, lastOpenedAt: now } : b
      )
      const next = { activeBoardId: boardId, boards }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  setBoardView: (boardId, view) => {
    set((state) => {
      const next = {
        preferredBoardViews: {
          ...state.preferredBoardViews,
          [boardId]: view,
        },
      }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  createBoard: ({ name, description = '', color = 'blush', templateId = 'general' }) => {
    const id = generateId('brd')
    const now = new Date().toISOString()
    const template =
      BOARD_TEMPLATES.find((t) => t.id === templateId) || { columns: DEFAULT_COLUMNS }

    const newBoard = {
      id,
      name: name.trim(),
      description: description.trim(),
      color,
      isFavorite: false,
      createdAt: now,
      lastOpenedAt: now,
    }

    const newColumns = template.columns.map((col, idx) => ({
      id: generateId('col'),
      boardId: id,
      title: col.title,
      color: col.color,
      order: idx,
    }))

    set((state) => {
      const next = {
        boards: [newBoard, ...state.boards],
        columns: [...state.columns, ...newColumns],
        activeBoardId: id,
        preferredBoardViews: { ...state.preferredBoardViews, [id]: 'kanban' },
      }
      persistFromState({ ...state, ...next })
      return next
    })

    get()._recordActivity('board_created', `Created board "${newBoard.name}"`)
    get().addToast(`Let's start something lovely on "${newBoard.name}"!`, 'success')
    return newBoard
  },

  updateBoard: (boardId, updates) => {
    set((state) => {
      const boards = state.boards.map((b) =>
        b.id === boardId ? { ...b, ...updates } : b
      )
      const next = { boards }
      persistFromState({ ...state, ...next })
      return next
    })
    get().addToast('Board updated', 'info')
  },

  toggleFavoriteBoard: (boardId) => {
    set((state) => {
      const boards = state.boards.map((b) =>
        b.id === boardId ? { ...b, isFavorite: !b.isFavorite } : b
      )
      const next = { boards }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  deleteBoard: (boardId) => {
    const board = get().boards.find((b) => b.id === boardId)
    set((state) => {
      const boards = state.boards.filter((b) => b.id !== boardId)
      const columns = state.columns.filter((c) => c.boardId !== boardId)
      const tasks = state.tasks.filter((t) => t.boardId !== boardId)
      const activeBoardId =
        state.activeBoardId === boardId ? boards[0]?.id || null : state.activeBoardId
      const next = { boards, columns, tasks, activeBoardId }
      persistFromState({ ...state, ...next })
      return next
    })
    if (board) {
      get().addToast(`Deleted "${board.name}"`, 'info')
    }
  },

  // --- Column Actions ---
  createColumn: (boardId, { title, color = 'nude' }) => {
    const boardCols = get().columns.filter((c) => c.boardId === boardId)
    const maxOrder = boardCols.reduce((max, c) => Math.max(max, c.order), -1)
    const newCol = {
      id: generateId('col'),
      boardId,
      title: title.trim(),
      color,
      order: maxOrder + 1,
    }
    set((state) => {
      const next = { columns: [...state.columns, newCol] }
      persistFromState({ ...state, ...next })
      return next
    })
    get().addToast(`Added column "${newCol.title}"`, 'success')
    return newCol
  },

  updateColumn: (columnId, updates) => {
    set((state) => {
      const columns = state.columns.map((c) =>
        c.id === columnId ? { ...c, ...updates } : c
      )
      const next = { columns }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  moveColumn: (boardId, columnId, direction) => {
    set((state) => {
      const boardCols = state.columns
        .filter((c) => c.boardId === boardId)
        .sort((a, b) => a.order - b.order)
      const idx = boardCols.findIndex((c) => c.id === columnId)
      const targetIdx = direction === 'left' ? idx - 1 : idx + 1
      if (idx === -1 || targetIdx < 0 || targetIdx >= boardCols.length) {
        return state
      }
      const reordered = [...boardCols]
      const [moved] = reordered.splice(idx, 1)
      reordered.splice(targetIdx, 0, moved)

      const orderMap = new Map(reordered.map((col, i) => [col.id, i]))
      const columns = state.columns.map((c) =>
        orderMap.has(c.id) ? { ...c, order: orderMap.get(c.id) } : c
      )
      const next = { columns }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  deleteColumn: (columnId) => {
    const col = get().columns.find((c) => c.id === columnId)
    set((state) => {
      const columns = state.columns.filter((c) => c.id !== columnId)
      const tasks = state.tasks.filter((t) => t.columnId !== columnId)
      const next = { columns, tasks }
      persistFromState({ ...state, ...next })
      return next
    })
    if (col) {
      get().addToast(`Removed column "${col.title}"`, 'info')
    }
  },

  // --- Task Actions ---
  createTask: ({
    boardId,
    columnId,
    title,
    description = '',
    priority = 'medium',
    assigneeId = '',
    labelIds = [],
    dueDate = '',
    subtasks = [],
  }) => {
    const now = new Date().toISOString()
    const colTasks = get().tasks.filter((t) => t.columnId === columnId)
    const maxOrder = colTasks.reduce((max, t) => Math.max(max, t.order ?? 0), -1)

    const newTask = {
      id: generateId('tsk'),
      boardId,
      columnId,
      order: maxOrder + 1,
      title: title.trim(),
      description: description.trim(),
      priority,
      assigneeId,
      labelIds,
      dueDate,
      subtasks,
      createdAt: now,
      updatedAt: now,
    }

    set((state) => {
      const next = { tasks: [...state.tasks, newTask] }
      persistFromState({ ...state, ...next })
      return next
    })

    const board = get().boards.find((b) => b.id === boardId)
    get()._recordActivity(
      'task_created',
      `Created "${newTask.title}"${board ? ` on ${board.name}` : ''}`
    )
    get().addToast('Task added', 'success')
    return newTask
  },

  updateTask: (taskId, updates) => {
    const existing = get().tasks.find((t) => t.id === taskId)
    if (!existing) return

    const now = new Date().toISOString()
    const targetColumnId = updates.columnId ?? existing.columnId
    const targetCol = get().columns.find((c) => c.id === targetColumnId)
    const prevCol = get().columns.find((c) => c.id === existing.columnId)

    set((state) => {
      const tasks = state.tasks.map((t) =>
        t.id === taskId ? { ...t, ...updates, updatedAt: now } : t
      )
      const next = { tasks }
      persistFromState({ ...state, ...next })
      return next
    })

    if (updates.columnId && updates.columnId !== existing.columnId && targetCol) {
      if (isColumnDone(targetCol) && !isColumnDone(prevCol)) {
        get()._recordActivity('task_completed', `Completed "${existing.title}"`)
        get().addToast('Another little win! ✨', 'success')
        get().triggerCelebration()
      } else {
        get()._recordActivity(
          'task_moved',
          `Moved "${existing.title}" to ${targetCol.title}`
        )
      }
    } else if (updates.title || updates.description || updates.dueDate || updates.priority) {
      get()._recordActivity('task_updated', `Updated "${updates.title || existing.title}"`)
    }
  },

  deleteTask: (taskId) => {
    const task = get().tasks.find((t) => t.id === taskId)
    set((state) => {
      const tasks = state.tasks.filter((t) => t.id !== taskId)
      const next = { tasks }
      persistFromState({ ...state, ...next })
      return next
    })
    if (task) {
      get().addToast(`Deleted "${task.title}"`, 'info')
    }
  },

  moveTaskDnd: (activeTaskId, targetColumnId, targetIndex = null) => {
    const state = get()
    const activeTask = state.tasks.find((t) => t.id === activeTaskId)
    if (!activeTask) return

    const sourceColumnId = activeTask.columnId
    const now = new Date().toISOString()

    // Tasks in target column (excluding active task)
    const destTasks = state.tasks
      .filter((t) => t.columnId === targetColumnId && t.id !== activeTaskId)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

    const insertAt =
      targetIndex === null || targetIndex < 0 || targetIndex > destTasks.length
        ? destTasks.length
        : targetIndex

    const updatedActive = {
      ...activeTask,
      columnId: targetColumnId,
      updatedAt: now,
    }

    destTasks.splice(insertAt, 0, updatedActive)
    const destOrderMap = new Map(destTasks.map((t, idx) => [t.id, idx]))

    // Re-normalize source column if different
    let sourceOrderMap = new Map()
    if (sourceColumnId !== targetColumnId) {
      const sourceTasks = state.tasks
        .filter((t) => t.columnId === sourceColumnId && t.id !== activeTaskId)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      sourceOrderMap = new Map(sourceTasks.map((t, idx) => [t.id, idx]))
    }

    set((prev) => {
      const tasks = prev.tasks.map((t) => {
        if (t.id === activeTaskId) {
          return {
            ...updatedActive,
            order: destOrderMap.get(t.id) ?? 0,
          }
        }
        if (destOrderMap.has(t.id)) {
          return { ...t, order: destOrderMap.get(t.id) }
        }
        if (sourceOrderMap.has(t.id)) {
          return { ...t, order: sourceOrderMap.get(t.id) }
        }
        return t
      })
      const next = { tasks }
      persistFromState({ ...prev, ...next })
      return next
    })

    if (sourceColumnId !== targetColumnId) {
      const prevCol = state.columns.find((c) => c.id === sourceColumnId)
      const nextCol = state.columns.find((c) => c.id === targetColumnId)
      if (nextCol && isColumnDone(nextCol) && !isColumnDone(prevCol)) {
        get()._recordActivity('task_completed', `Completed "${activeTask.title}"`)
        get().addToast('Another little win! ✨', 'success')
        get().triggerCelebration()
      } else if (nextCol) {
        get()._recordActivity(
          'task_moved',
          `Moved "${activeTask.title}" to ${nextCol.title}`
        )
      }
    }
  },

  // --- Labels Actions ---
  createLabel: ({ name, color = 'blush' }) => {
    const newLabel = { id: generateId('lbl'), name: name.trim(), color }
    set((state) => {
      const next = { labels: [...state.labels, newLabel] }
      persistFromState({ ...state, ...next })
      return next
    })
    get().addToast(`Label "${newLabel.name}" created`, 'success')
    return newLabel
  },

  updateLabel: (labelId, updates) => {
    set((state) => {
      const labels = state.labels.map((l) =>
        l.id === labelId ? { ...l, ...updates } : l
      )
      const next = { labels }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  deleteLabel: (labelId) => {
    set((state) => {
      const labels = state.labels.filter((l) => l.id !== labelId)
      const tasks = state.tasks.map((t) => ({
        ...t,
        labelIds: (t.labelIds || []).filter((id) => id !== labelId),
      }))
      const next = { labels, tasks }
      persistFromState({ ...state, ...next })
      return next
    })
    get().addToast('Label removed', 'info')
  },

  // --- Team Members & Profile Actions ---
  setCurrentUser: (memberId) => {
    set((state) => {
      const next = { currentUserId: memberId }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  addMember: ({ name, email = '', role = 'Contributor', color = 'sky' }) => {
    const newMember = {
      id: generateId('mem'),
      name: name.trim(),
      email: email.trim(),
      role: role.trim() || 'Contributor',
      color,
      avatarUrl: '',
    }
    set((state) => {
      const next = { members: [...state.members, newMember] }
      persistFromState({ ...state, ...next })
      return next
    })
    get().addToast(`${newMember.name} joined the workspace`, 'success')
    return newMember
  },

  updateMember: (memberId, updates) => {
    set((state) => {
      const members = state.members.map((m) =>
        m.id === memberId ? { ...m, ...updates } : m
      )
      const next = { members }
      persistFromState({ ...state, ...next })
      return next
    })
  },

  removeMember: (memberId) => {
    set((state) => {
      const members = state.members.filter((m) => m.id !== memberId)
      const tasks = state.tasks.map((t) =>
        t.assigneeId === memberId ? { ...t, assigneeId: '' } : t
      )
      const currentUserId =
        state.currentUserId === memberId ? members[0]?.id || '' : state.currentUserId
      const next = { members, tasks, currentUserId }
      persistFromState({ ...state, ...next })
      return next
    })
    get().addToast('Team member removed', 'info')
  },

  // --- Reset Demo Data ---
  resetDemoData: () => {
    const demo = createDemoData()
    storageService.saveAppState(demo)
    set({
      currentUserId: demo.currentUserId,
      boards: demo.boards,
      columns: demo.columns,
      tasks: demo.tasks,
      labels: demo.labels,
      members: demo.members,
      activities: demo.activities,
      preferredBoardViews: demo.preferredBoardViews,
      activeBoardId: demo.activeBoardId,
      searchQuery: '',
    })
    get().addToast('Demo workspace restored!', 'success')
  },
}))
