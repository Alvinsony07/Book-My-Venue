import { useNavigate } from 'react-router-dom'
import { ForbiddenState, Button } from '@bookmyown/ui'
import { useAuth } from '../lib/AuthContext'

export default function Forbidden() {
  const navigate = useNavigate()
  const { signOut } = useAuth()

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <ForbiddenState
      title="Admin Access Required"
      message="This panel is restricted to BookMyOwn super admins. If you believe this is a mistake, contact your system administrator."
      action={
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button onClick={handleSignOut}>
            Sign out
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/login', { replace: true })}
          >
            Sign in with a different account
          </Button>
        </div>
      }
    />
  )
}
