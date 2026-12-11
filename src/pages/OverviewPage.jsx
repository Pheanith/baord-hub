import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Kanban,
  ListTodo,
  Sparkles,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useBoards } from '../hooks/useBoards'
import { useTasks } from '../hooks/useTasks'
import { useAppStore } from '../store/useAppStore'
import { RecentActivity } from '../components/dashboard/RecentActivity'
import { RecentBoards } from '../components/dashboard/RecentBoards'
import { StatCard } from '../components/dashboard/StatCard'
import { UpcomingDeadlines } from '../components/dashboard/UpcomingDeadlines'
import { TaskModal } from '../components/task/TaskModal'

export function OverviewPage() {
  const navigate = useNavigate()
  const searchQuery = useAppStore((s) => s.searchQuery)
  const setActiveBoard = useAppStore((s) => s.setActiveBoard)
  const { boards, recentBoards } = useBoards()
  const { summary, tasks: matchingTasks } = useTasks({ search: searchQuery })
  const [selectedTaskId, setSelectedTaskId] = useState(null)

  const matchingBoards = searchQuery.trim()
    ? boards.filter((b) =>
        b.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : []

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Global Search Results Banner */}
      {searchQuery.trim() && (
        <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-[var(--text-muted)]" />
            <h2 className="font-display text-sm font-extrabold text-[var(--text-primary)]">
              Search results for "{searchQuery.trim()}"
            </h2>
          </div>

          {matchingBoards.length === 0 && matchingTasks.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              Hmm, couldn't find anything.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchingBoards.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)] mb-2">
                    Boards ({matchingBoards.length})
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {matchingBoards.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          setActiveBoard(b.id)
                          navigate(`/boards/${b.id}`)
                        }}
                        className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2 text-left text-xs font-semibold hover:bg-[var(--bg-hover)]"
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchingTasks.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)] mb-2">
                    Tasks ({matchingTasks.length})
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {matchingTasks.slice(0, 6).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTaskId(t.id)}
                        className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2 text-left text-xs font-semibold hover:bg-[var(--bg-hover)]"
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <StatCard
          icon={Kanban}
          label="Total Boards"
          value={boards.length}
          accentBg="#E8CFC4"
        />
        <StatCard
          icon={ListTodo}
          label="Total Tasks"
          value={summary.total}
          accentBg="#DCECF7"
        />
        <StatCard
          icon={Clock}
          label="In Progress"
          value={summary.inProgress}
          accentBg="#F8E1E5"
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed"
          value={summary.completed}
          accentBg="#D7E5D4"
        />
        <StatCard
          icon={AlertCircle}
          label="Overdue"
          value={summary.overdue}
          accentBg="#F4C6D0"
        />
      </div>

      {/* Recent Boards */}
      <RecentBoards boards={recentBoards} />

      {/* Deadlines & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UpcomingDeadlines />
        <RecentActivity />
      </div>

      <TaskModal
        taskId={selectedTaskId}
        isOpen={Boolean(selectedTaskId)}
        onClose={() => setSelectedTaskId(null)}
      />
    </div>
  )
}
