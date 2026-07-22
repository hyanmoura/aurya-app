import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../../components/common/Logo'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import { useAuth } from '../../hooks/useAuth'
import useUserProfile from '../../hooks/useUserProfile'
import { mockUser } from '../../services/mockData'
import { ROUTES } from '../../utils/constants'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { onboardingCompleted } = useUserProfile()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      login(mockUser)
      navigate(onboardingCompleted ? ROUTES.HOME : ROUTES.ONBOARDING)
    }, 800)
  }

  return (
    <div className="login page page--centered">
      <div className="login__header">
        <Logo size="md" variant="dark" className="login__logo" />
        <Heading level={2}>Bem-vinda de volta</Heading>
        <Text color="secondary">
          Acesse sua jornada de saúde e estética avançada.
        </Text>
      </div>

      <form className="login__form" onSubmit={handleSubmit}>
        <Input
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>

      <div className="login__footer">
        <Text variant="caption" color="muted">
          Esqueceu sua senha?{' '}
          <button type="button" className="login__link">Recuperar</button>
        </Text>
        <Text variant="caption" color="muted">
          Ainda não tem conta?{' '}
          <button type="button" className="login__link">Cadastre-se</button>
        </Text>
      </div>
    </div>
  )
}
