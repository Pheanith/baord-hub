import { useEffect, useMemo, useState } from 'react'
import { Flower2, Plus, Sparkles } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { getColorOption } from '../constants/colors'
import { BoardContainer } from '../components/board/BoardContainer'
import { BoardHeader } from '../components/board/BoardHeader'
import { BoardModal } from '../components/board/BoardModal'
import { BoardToolbar } from '../components/board/BoardToolbar'
import { ColumnModal } from '../components/board/ColumnModal'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'
import { Modal } from '../components/common/Modal'
import { TaskForm } from '../components/task/TaskForm'
import { TaskList } from '../components/task/TaskList'
import { TaskModal } from '../components/task/TaskModal'
import { useBoards } from '../hooks/useBoards'
import { useTasks } from '../hooks/useTasks'
import { useAppStore } from '../store/useAppStore'

const DEFAULT_FILTERS = {
  priority: 'all',
  status: 'all',
  assigneeId: 'all',
  labelId: 'all',
  dueDate: 'all',
}

export function BoardsPage() {
  const { boardId } = useParams()
  const navigate = useNavigate()
  const { boards, activeBoard, preferredBoardViews } = useBoards()
  const setActiveBoard = useAppStore((s) => s.setActiveBoard)
  const setBoardView = useAppStore((s) => s.setBoardView)
  const allColumns = useAppStore((s) => s.columns)
  const searchQuery = useAppStore((s) => s.searchQuery)

  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [sortBy, setSortBy] = useState('order')
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [newTaskColumnId, setNewTaskColumnId] = useState(null)
  const [boardModalOpen, setBoardModalOpen] = useState(false)
  const [editingBoard, setEditingBoard] = useState(null)
  const [columnModalOpen, setColumnModalOpen] = useState(false)
  const [editingColumn, setEditingColumn] = useState(null)

  const currentBoard = useMemo(() => {
    if (boardId) {
      return boards.find((b) => b.id === boardId) || activeBoard
    }
    return activeBoard
  }, [boardId, boards, activeBoard])

  useEffect(() => {
    if (boardId && boards.some((b) => b.id === boardId)) {
      setActiveBoard(boardId)
    }
  }, [boardId, boards, setActiveBoard])

  const boardColumns = useMemo(() => {
    if (!currentBoard) return []
    return allColumns
      .filter((c) => c.boardId === currentBoard.id)
      .sort((a, b) => a.order - b.order)
  }, [allColumns, currentBoard])

  const { tasks } = useTasks(
    {
      ...filters,
      boardId: currentBoard?.id || 'none',
      search: searchQuery,
    },
    sortBy
  )

  if (!currentBoard) {
    return (
      <div className="max-w-3xl mx-auto py-8">
        <EmptyState
          icon={Flower2}
          title="Nothing blooming here yet. Start something lovely! 🌷"
          description="Create your first project board to organize tasks in Kanban or List view."
          action={
            <Button
              variant="blush"
              onClick={() => {
                setEditingBoard(null)
                setBoardModalOpen(true)
              }}
            >
              <Plus className="h-4 w-4" />
              Create First Board
            </Button>
          }
        />
        <BoardModal
          isOpen={boardModalOpen}
          onClose={() => setBoardModalOpen(false)}
          board={editingBoard}
        />
      </div>
    )
  }

  const view = preferredBoardViews[currentBoard.id] || 'kanban'
  const allDone =
    currentBoard.stats.totalTasks > 0 &&
    currentBoard.stats.completedTasks === currentBoard.stats.totalTasks

  const handleOpenNewTask = (colId = null) => {
    const fallbackCol = colId || boardColumns[0]?.id || null
    if (!fallbackCol) {
      setEditingColumn(null)
      setColumnModalOpen(true)
      return
    }
    setNewTaskColumnId(fallbackCol)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Quick Board Tabs + New Board CRUD Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {boards.map((b) => {
          const isCurrent = b.id === currentBoard.id
          const dotColor = getColorOption(b.color).bg
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setActiveBoard(b.id)
                navigate(`/boards/${b.id}`)
              }}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isCurrent
                  ? 'border-[var(--accent-primary-strong)] bg-[var(--accent-primary)]/45 text-[var(--text-primary)]'
                  : 'border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: dotColor }}
              />
              <span>{b.name}</span>
              <span className="text-[10px] text-[var(--text-muted)]">
                {b.stats.totalTasks}
              </span>
            </button>
          )
        })}
        <Button
          variant="blush"
          size="xs"
          onClick={() => {
            setEditingBoard(null)
            setBoardModalOpen(true)
          }}
          className="shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          New Board
        </Button>
      </div>

      <BoardHeader
        board={currentBoard}
        onEditBoard={(b) => {
          setEditingBoard(b)
          setBoardModalOpen(true)
        }}
        onCreateBoard={() => {
          setEditingBoard(null)
          setBoardModalOpen(true)
        }}
      />

      {allDone && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#BFD4BB] bg-[#EAF2E8] px-4 py-2.5 text-xs font-bold text-[#384D38]">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>Look at you! Everything is done! ✨</span>
        </div>
      )}

      <BoardToolbar
        view={view}
        onViewChange={(nextView) => setBoardView(currentBoard.id, nextView)}
        onAddTask={() => handleOpenNewTask(null)}
        onAddColumn={() => {
          setEditingColumn(null)
          setColumnModalOpen(true)
        }}
        filters={filters}
        onFiltersChange={setFilters}
        onClearFilters={() => {
          setFilters(DEFAULT_FILTERS)
          setSortBy('order')
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        columns={boardColumns}
      />

      {view === 'kanban' ? (
        <BoardContainer
          columns={boardColumns}
          tasks={tasks}
          onAddTask={(colId) => handleOpenNewTask(colId)}
          onAddColumn={() => {
            setEditingColumn(null)
            setColumnModalOpen(true)
          }}
          onEditColumn={(col) => {
            setEditingColumn(col)
            setColumnModalOpen(true)
          }}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
        />
      ) : (
        <TaskList
          tasks={tasks}
          columns={boardColumns}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
        />
      )}

      {/* Task Detail Modal */}
      <TaskModal
        taskId={selectedTaskId}
        isOpen={Boolean(selectedTaskId)}
        onClose={() => setSelectedTaskId(null)}
      />

      {/* Quick Create Task Modal */}
      <Modal
        isOpen={Boolean(newTaskColumnId)}
        onClose={() => setNewTaskColumnId(null)}
        title="Create Task"
        subtitle={`Adding to ${currentBoard.name}`}
      >
        <TaskForm
          boardId={currentBoard.id}
          columnId={newTaskColumnId}
          onCreated={() => setNewTaskColumnId(null)}
          onCancel={() => setNewTaskColumnId(null)}
        />
      </Modal>

      {/* Edit / Create Board Modal */}
      <BoardModal
        isOpen={boardModalOpen}
        onClose={() => setBoardModalOpen(false)}
        board={editingBoard}
      />

      {/* Create / Edit Column Modal */}
      <ColumnModal
        isOpen={columnModalOpen}
        onClose={() => setColumnModalOpen(false)}
        boardId={currentBoard.id}
        column={editingColumn}
      />
    </div>
  )
}
