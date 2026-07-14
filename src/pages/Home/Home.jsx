import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import WellnessCard from '../../components/cards/WellnessCard'
import MissionCard from '../../components/cards/MissionCard'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import Avatar from '../../components/ui/Avatar'
import { useAuth } from '../../hooks/useAuth'
import { mockHomeData } from '../../services/mockData'
import { mockClubUser } from '../../services/mockClubData'
import { ROUTES } from '../../utils/constants'
import './Home.css'

export default function Home() {
  const { user } = useAuth()
  const {
    auryaIndex,
    evolutionMessage,
    dailyMission,
    streak,
  } = mockHomeData

  return (
    <AppLayout>
      <div className="home">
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

        <section className="home__section home__section--hero">
          <WellnessCard
            score={auryaIndex}
            label="Índice Aurya"
            message={evolutionMessage}
            compact
          />
        </section>

        <section className="home__section">
          <Link to={ROUTES.CHALLENGES} className="home__primary-cta">
            <MissionCard
              tasks={dailyMission.tasks}
              reward={dailyMission.reward}
              compact
            />
            <span className="home__primary-cta-action">
              Continuar Evolução
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </section>

        <section className="home__section home__section--last">
          <Link to={ROUTES.CLUB} className="home__secondary-link">
            {mockClubUser.pointsBalance} pontos · Clube Aurya
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </section>
      </div>
    </AppLayout>
  )
}
