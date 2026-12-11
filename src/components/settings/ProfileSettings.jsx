import { useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { Avatar } from '../common/Avatar'
import { Button } from '../common/Button'
import { Input } from '../common/Input'

function ProfileEditForm({ user }) {
  const updateMember = useAppStore((s) => s.updateMember)
  const addToast = useAppStore((s) => s.addToast)

  const [name, setName] = useState(user.name || '')
  const [email, setEmail] = useState(user.email || '')
  const [role, setRole] = useState(user.role || '')

  const handleSave = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    updateMember(user.id, {
      name: name.trim(),
      email: email.trim(),
      role: role.trim(),
    })
    addToast('Profile updated', 'success')
  }

  return (
    <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
      <Input
        id="profile-name"
        label="Display Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        id="profile-email"
        label="Email (optional)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        id="profile-role"
        label="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <div className="sm:col-span-3 flex justify-end">
        <Button type="submit" variant="blush" size="sm">
          Save Profile
        </Button>
      </div>
    </form>
  )
}

export function ProfileSettings() {
  const members = useAppStore((s) => s.members)
  const currentUserId = useAppStore((s) => s.currentUserId)
  const setCurrentUser = useAppStore((s) => s.setCurrentUser)

  const currentUser = members.find((m) => m.id === currentUserId) || members[0]

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
        Local User Profile
      </h2>
      <p className="text-xs text-[var(--text-muted)] mt-0.5 mb-4">
        Select who you are in this workspace or edit your profile details.
      </p>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Avatar member={currentUser} size="lg" />
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-1">
            Active Local User
          </label>
          <select
            value={currentUserId}
            onChange={(e) => setCurrentUser(e.target.value)}
            className="w-full max-w-xs rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none"
          >
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.role || 'Member'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {currentUser && <ProfileEditForm key={currentUser.id} user={currentUser} />}
    </section>
  )
}
