import { useNavigate } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import Avatar from '../../components/ui/Avatar'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import useProgress from '../../hooks/useProgress'
import useUserProfile from '../../hooks/useUserProfile'
import { getStreakHumanized } from '../../services/streakService'
import { formatDisplayDate } from '../../utils/dateUtils'
import { mockProfileMenu } from '../../services/mockData'
import { ROUTES } from '../../utils/constants'
import './Profile.css'

const MENU_ICONS = {
  club: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7L2 9.4h7.6L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  user: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  protocol: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  history: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  bell: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  help: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9.5 9a2.5 2.5 0 115 0c0 2-2.5 1.5-2.5 4M12 17h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
}

export default function Profile() {
  const { user, logout } = useAuth()
  const { xp, auryaPoints } = useProgress()
  const { profile, streak } = useUserProfile()
  const navigate = useNavigate()

  const displayIndex = profile.auryaIndex ?? user?.auryaIndex
  const humanizedStreak = getStreakHumanized(streak.currentStreak)
  const firstActivityLabel = streak.firstActivityDate
    ? formatDisplayDate(streak.firstActivityDate)
    : 'Ainda não registrado'

  const handleLogout = () => {
    logout()
    navigate(ROUTES.LOGIN)
  }

  const handleMenuClick = (item) => {
    if (item.route) {
      navigate(item.route)
    }
  }

  return (
    <AppLayout>
      <div className="profile motion-stagger">
        <div className="profile__hero">
          <Avatar name={user?.name} size="xl" />
          <Heading level={2}>{user?.name}</Heading>
          <Text color="secondary">{user?.email}</Text>
          <Badge variant="dark">{user?.plan} · Membro desde {user?.memberSince}</Badge>
        </div>

        <div className="profile__stats">
          <div className="profile__stat">
            <Text variant="label">{displayIndex}</Text>
            <Text variant="caption" color="muted">Índice Aurya</Text>
          </div>
          <div className="profile__stat-divider" />
          <div className="profile__stat">
            <Text variant="label">{xp}</Text>
            <Text variant="caption" color="muted">XP</Text>
          </div>
          <div className="profile__stat-divider" />
          <div className="profile__stat">
            <Text variant="label">{auryaPoints}</Text>
            <Text variant="caption" color="muted">Pontos Aurya</Text>
          </div>
        </div>

        <section className="profile__constancy aurya-card" aria-label="Constância">
          <Text variant="overline" color="muted">Constância</Text>
          {humanizedStreak && (
            <Text variant="body" color="secondary" className="profile__constancy-lead">
              {humanizedStreak}
            </Text>
          )}
          <div className="profile__constancy-grid">
            <div className="profile__constancy-item">
              <Text variant="label">{streak.currentStreak}</Text>
              <Text variant="caption" color="muted">Sequência atual</Text>
            </div>
            <div className="profile__constancy-item">
              <Text variant="label">{streak.bestStreak}</Text>
              <Text variant="caption" color="muted">Maior sequência</Text>
            </div>
            <div className="profile__constancy-item">
              <Text variant="label">{streak.totalDaysRegistered}</Text>
              <Text variant="caption" color="muted">Dias registrados</Text>
            </div>
            <div className="profile__constancy-item profile__constancy-item--wide">
              <Text variant="label">{firstActivityLabel}</Text>
              <Text variant="caption" color="muted">Primeiro registro</Text>
            </div>
          </div>
        </section>

        <nav className="profile__menu" aria-label="Menu do perfil">
          {mockProfileMenu.map((item) => (
            <button
              key={item.id}
              type="button"
              className="profile__menu-item"
              onClick={() => handleMenuClick(item)}
            >
              <span className="profile__menu-icon">{MENU_ICONS[item.icon]}</span>
              <Text variant="label">{item.label}</Text>
              <svg className="profile__menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </nav>

        <div className="profile__logout">
          <Button variant="ghost" fullWidth onClick={handleLogout} className="profile__logout-btn">
            Encerrar sessão
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
