import { RegisterView } from '../../../components/RegisterView'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()

  const handleRegister = () => {
    // TODO: Implement registration API call
    console.log('Register completed')
    // On success, navigate to login or app
    navigate('/auth/login')
  }

  return (
    <RegisterView 
      inviteCode=""
      onRegister={handleRegister}
    />
  )
}
