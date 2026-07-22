import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import WellnessCard from '../../components/cards/WellnessCard'
import MissionCard from '../../components/cards/MissionCard'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import Avatar from '../../components/ui/Avatar'
import { useAuth } from '../../hooks/useAuth'
import useProgress from '../../hooks/useProgress'
import { mockHomeData } from '../../services/mockData'
import { ROUTES } from '../../utils/constants'
import './Home.css'

export default function Home() {
  const { user } = useAuth()
  const {
    auryaIndex,
    evolutionMessage,
    streak,
  } = mockHomeData
  const {
    auryaPoints,
    dailyMissionTasks,
    nextPendingMission,
  } = useProgress()

  return (
    <AppLayout>
      <div className="home motion-stagger">
        <header className="home__greeting">
          <div>
            <Text variant="overline" color="muted">Bom dia</Text>
            <Heading level={2}>{user?.name?.split(' ')[0] || 'Visitante'}</Heading>
            <Text variant="caption" color="gold" className="home__streak">
              {streak.days} dias de sequência
            </Text>
          </div>
          <Avatar name={user?.name} size="md" />
        </header>

        <section className="home__section home__section--index">
          <WellnessCard
            score={auryaIndex}
            label="Índice Aurya"
            message={evolutionMessage}
            compact
            home
            animate
          />
        </section>

        <section className="home__section home__section--mission">
          <MissionCard
            tasks={dailyMissionTasks}
            reward={nextPendingMission?.xp}
            primary
            ctaTo={ROUTES.CHALLENGES}
            ctaLabel="Continuar evolução"
          />
        </section>

        <section className="home__section home__section--last">
          <Link to={ROUTES.CLUB} className="home__secondary-link">
            {auryaPoints} pontos · Clube Aurya
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </section>
      </div>
    </AppLayout>
  )
}
