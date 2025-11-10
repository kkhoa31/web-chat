import { LoginView } from '~/components/LoginView'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '~/store/auth.store'

export default function Login() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const handleLogin = () => {
    // TODO: Implement login API call
    console.log('Login completed')
    // Mock auth for now
    const mockUser = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
    }
    const mockToken = 'mock-token'
    
    setAuth(mockUser, mockToken)
    // Navigate to app
    navigate('/app/chat')
  }

  return <LoginView onLogin={handleLogin} />
}
