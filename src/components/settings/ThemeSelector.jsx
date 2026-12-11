import { Check, Moon, Sun } from 'lucide-react'
import { THEME_OPTIONS, useThemeStore } from '../../store/useThemeStore'

export function ThemeSelector() {
  const theme = useThemeStore((s) => s.theme)
  const mode = useThemeStore((s) => s.mode)
  const setTheme = useThemeStore((s) => s.setTheme)
  const setMode = useThemeStore((s) => s.setMode)

  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
            Appearance & Theme
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Pick a pastel palette and light or dark mode.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface-soft)] p-1">
          <button
            type="button"
            onClick={() => setMode('light')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'light'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
            Light
          </button>
          <button
            type="button"
            onClick={() => setMode('dark')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'dark'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
            Dark
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {THEME_OPTIONS.map((option) => {
          const active = theme === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setTheme(option.id)}
              className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                active
                  ? 'border-[var(--accent-primary-strong)] bg-[var(--accent-secondary-soft)]/40 ring-1 ring-[var(--accent-primary-strong)]/30'
                  : 'border-[var(--border-soft)] bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {option.name}
                  </span>
                  {active && (
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent-primary-strong)] text-white">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {option.description}
                </p>
                <div className="mt-3 flex items-center gap-1.5">
                  {option.swatches.map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="h-5 w-5 rounded-full border border-black/10"
                    />
                  ))}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
