import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../../components/common/Logo'
import { ROUTES, SPLASH_DURATION_MS } from '../../utils/constants'
import './Splash.css'

export default function Splash() {
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 100)
    const navTimer = setTimeout(() => navigate(ROUTES.LOGIN), SPLASH_DURATION_MS)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(navTimer)
    }
  }, [navigate])

  return (
    <div className={`splash${visible ? ' splash--visible' : ''}`}>
      <div className="splash__content">
        <Logo size="lg" showTagline variant="light" />
      </div>
      <div className="splash__loader" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}
