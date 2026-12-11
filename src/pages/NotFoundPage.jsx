import { Flower2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'

export function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="max-w-md mx-auto py-12">
      <EmptyState
        icon={Flower2}
        title="Oops, this page wandered off 🌸"
        description="The page you're looking for doesn't exist in your workspace."
        action={
          <Button variant="blush" onClick={() => navigate('/')}>
            Back to Overview
          </Button>
        }
      />
    </div>
  )
}
