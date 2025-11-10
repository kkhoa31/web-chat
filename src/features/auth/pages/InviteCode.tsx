import { InviteCodeView } from '~/components/InviteCodeView'
import { useNavigate } from 'react-router-dom'

export default function InviteCode() {
  const navigate = useNavigate()

  const handleInviteCodeSubmit = (code: string) => {
    // TODO: Validate invite code with API
    console.log('Invite code submitted:', code)
    // Navigate to register on success
    navigate('/auth/register')
  }

  const handleNavigateToLogin = () => {
    navigate('/auth/login')
  }

  return (
    <InviteCodeView 
      onInviteCodeSubmit={handleInviteCodeSubmit}
      onNavigateToLogin={handleNavigateToLogin}
    />
  )
}
