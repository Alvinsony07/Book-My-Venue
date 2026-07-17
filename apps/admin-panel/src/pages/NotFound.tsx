import { useNavigate } from 'react-router-dom'
import { NotFoundState, Button } from '@bookmyown/ui'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <NotFoundState
      action={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => navigate(-1)}>
            Go back
          </Button>
          <Button onClick={() => navigate('/dashboard', { replace: true })}>
            Dashboard
          </Button>
        </div>
      }
    />
  )
}
