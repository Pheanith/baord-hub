import { useState } from 'react'
import { useAppStore } from '../../store/useAppStore'

const SPARKLES = [
  { id: 1, symbol: '✨', left: '42%', top: '35%', delay: '0ms' },
  { id: 2, symbol: '🌷', left: '54%', top: '30%', delay: '80ms' },
  { id: 3, symbol: '⭐', left: '48%', top: '42%', delay: '140ms' },
  { id: 4, symbol: '🎀', left: '58%', top: '40%', delay: '60ms' },
]

export function CelebrationBurst() {
  const celebrationKey = useAppStore((s) => s.celebrationKey)
  const [dismissedKey, setDismissedKey] = useState(0)

  if (celebrationKey === 0 || dismissedKey === celebrationKey) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {SPARKLES.map((item, idx) => (
        <span
          key={`${celebrationKey}-${item.id}`}
          style={{ left: item.left, top: item.top, animationDelay: item.delay }}
          onAnimationEnd={idx === 0 ? () => setDismissedKey(celebrationKey) : undefined}
          className="absolute text-2xl animate-sparkle-pop select-none"
        >
          {item.symbol}
        </span>
      ))}
    </div>
  )
}
