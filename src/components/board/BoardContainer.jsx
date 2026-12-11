import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { Plus, Sparkles } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { Button } from '../common/Button'
import { EmptyState } from '../common/EmptyState'
import { TaskCard } from '../task/TaskCard'
import { BoardColumn } from './BoardColumn'

export function BoardContainer({
  columns,
  tasks,
  onAddTask,
  onAddColumn,
  onEditColumn,
  onSelectTask,
}) {
  const moveTaskDnd = useAppStore((s) => s.moveTaskDnd)
  const allTasks = useAppStore((s) => s.tasks)
  const [activeTaskId, setActiveTaskId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const activeTask = activeTaskId
    ? allTasks.find((t) => t.id === activeTaskId) || null
    : null

  const handleDragStart = (event) => {
    setActiveTaskId(event.active.id)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveTaskId(null)

    if (!over) return

    const activeId = active.id
    const overId = over.id
    if (activeId === overId) return

    const overData = over.data?.current

    if (overData?.type === 'column') {
      moveTaskDnd(activeId, overId, null)
      return
    }

    if (overData?.type === 'task') {
      const overTask = overData.task
      const destColTasks = tasks
        .filter((t) => t.columnId === overTask.columnId && t.id !== activeId)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      const targetIdx = destColTasks.findIndex((t) => t.id === overTask.id)
      moveTaskDnd(
        activeId,
        overTask.columnId,
        targetIdx === -1 ? destColTasks.length : targetIdx
      )
    }
  }

  if (columns.length === 0) {
    return (
      <EmptyState
        icon={Sparkles}
        title="Nothing blooming here yet. Start something lovely! 🌷"
        description="Add your first column to begin organizing tasks on this board."
        action={
          <Button variant="blush" onClick={onAddColumn}>
            <Plus className="h-4 w-4" />
            Add First Column
          </Button>
        }
      />
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTaskId(null)}
    >
      <div className="flex items-start gap-4 overflow-x-auto pb-4 pt-1">
        {columns.map((column, index) => {
          const colTasks = tasks
            .filter((t) => t.columnId === column.id)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

          return (
            <BoardColumn
              key={column.id}
              column={column}
              tasks={colTasks}
              isFirst={index === 0}
              isLast={index === columns.length - 1}
              onAddTask={onAddTask}
              onEditColumn={onEditColumn}
              onSelectTask={onSelectTask}
            />
          )
        })}

        {/* Add Column quick card */}
        <button
          type="button"
          onClick={onAddColumn}
          className="flex h-14 w-[260px] shrink-0 items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-soft)]/60 text-sm font-semibold text-[var(--text-muted)] hover:border-[var(--accent-primary-strong)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Column
        </button>
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  )
}
