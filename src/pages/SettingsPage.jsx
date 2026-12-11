import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '../components/common/Button'
import { ConfirmDialog } from '../components/common/ConfirmDialog'
import { LabelsSettings } from '../components/settings/LabelsSettings'
import { ProfileSettings } from '../components/settings/ProfileSettings'
import { TeamSettings } from '../components/settings/TeamSettings'
import { ThemeSelector } from '../components/settings/ThemeSelector'
import { useAppStore } from '../store/useAppStore'

export function SettingsPage() {
  const resetDemoData = useAppStore((s) => s.resetDemoData)
  const [confirmReset, setConfirmReset] = useState(false)

  return (
    <div className="flex flex-col gap-5 max-w-4xl mx-auto">
      <ThemeSelector />
      <ProfileSettings />
      <TeamSettings />
      <LabelsSettings />

      {/* Workspace Data */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
        <div>
          <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
            Workspace Data
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            All data is saved locally in your browser. Restore the starter demo workspace anytime.
          </p>
        </div>
        <Button variant="secondary" onClick={() => setConfirmReset(true)}>
          <RotateCcw className="h-4 w-4" />
          Reset Demo Data
        </Button>
      </section>

      <ConfirmDialog
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={resetDemoData}
        title="Reset demo workspace?"
        message="This will replace your current local boards, tasks, and team members with the original CozyBoard demo data."
        confirmLabel="Reset Workspace"
      />
    </div>
  )
}
