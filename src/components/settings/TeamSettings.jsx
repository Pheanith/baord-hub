import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { PASTEL_PALETTE } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { Avatar } from '../common/Avatar'
import { Button } from '../common/Button'
import { Input } from '../common/Input'

export function TeamSettings() {
  const members = useAppStore((s) => s.members)
  const currentUserId = useAppStore((s) => s.currentUserId)
  const addMember = useAppStore((s) => s.addMember)
  const removeMember = useAppStore((s) => s.removeMember)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [color, setColor] = useState('sky')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    addMember({ name, email, role, color })
    setName('')
    setEmail('')
    setRole('')
  }

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
        Team Members
      </h2>
      <p className="text-xs text-[var(--text-muted)] mt-0.5 mb-4">
        Manage local assignees for tasks across your boards.
      </p>

      <div className="flex flex-col gap-2 mb-5">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3.5 py-2.5"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Avatar member={member} size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {member.name}
                  {member.id === currentUserId && (
                    <span className="ml-2 rounded-full bg-[var(--accent-primary)] px-2 py-0.5 text-[10px] font-semibold">
                      You
                    </span>
                  )}
                </p>
                <p className="truncate text-xs text-[var(--text-muted)]">
                  {member.role || 'Contributor'}
                  {member.email ? ` • ${member.email}` : ''}
                </p>
              </div>
            </div>

            {members.length > 1 && (
              <button
                type="button"
                onClick={() => removeMember(member.id)}
                aria-label={`Remove ${member.name}`}
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[#F8E1E5] hover:text-[#9A3A4F] transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
        <Input
          id="member-name"
          label="Name"
          placeholder="Alex Rivera"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          id="member-email"
          label="Email (optional)"
          placeholder="alex@team.dev"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          id="member-role"
          label="Role"
          placeholder="Developer"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <div className="flex items-center gap-2">
          <select
            aria-label="Avatar color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-2.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none"
          >
            {PASTEL_PALETTE.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <Button type="submit" variant="secondary" className="shrink-0">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </form>
    </section>
  )
}
