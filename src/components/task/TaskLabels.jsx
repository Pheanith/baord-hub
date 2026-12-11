import { getColorOption } from '../../constants/colors'
import { useAppStore } from '../../store/useAppStore'
import { Badge } from '../common/Badge'

export function TaskLabels({ labelIds = [], maxVisible = 3 }) {
  const labels = useAppStore((s) => s.labels)
  if (!labelIds || labelIds.length === 0) return null

  const resolved = labelIds
    .map((id) => labels.find((l) => l.id === id))
    .filter(Boolean)

  if (resolved.length === 0) return null

  const visible = resolved.slice(0, maxVisible)
  const extra = resolved.length - visible.length

  return (
    <div className="flex flex-wrap items-center gap-1">
      {visible.map((label) => {
        const palette = getColorOption(label.color)
        return (
          <Badge key={label.id} bg={palette.soft} text={palette.text}>
            {label.name}
          </Badge>
        )
      })}
      {extra > 0 && (
        <span className="text-[11px] font-semibold text-[var(--text-muted)]">
          +{extra}
        </span>
      )}
    </div>
  )
}
