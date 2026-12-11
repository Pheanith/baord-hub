import { PRIORITIES } from '../../constants/priorities'
import { Badge } from '../common/Badge'

export function TaskPriority({ priority = 'medium' }) {
  const config = PRIORITIES[priority] || PRIORITIES.medium
  return (
    <Badge bg={config.bg} text={config.text} dotColor={config.dot}>
      {config.label}
    </Badge>
  )
}
