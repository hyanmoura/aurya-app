import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import WellnessCard from '../../components/cards/WellnessCard'
import MissionCard from '../../components/cards/MissionCard'
import StreakCard from '../../components/cards/StreakCard'
import ExperienceCard from '../../components/cards/ExperienceCard'
import EvolutionCard from '../../components/cards/EvolutionCard'
import QuickActionButton from '../../components/common/QuickActionButton'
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
    level,
    dailyMission,
    streak,
    nextExperience,
    skinEvolution,
    quickActions,
  } = mockHomeData

  return (
    <AppLayout>
      <div className="home">
        <header className="home__greeting">
          <div>
            <Text variant="overline" color="muted">Bom dia</Text>
            <Heading level={2}>{user?.name?.split(' ')[0] || 'Visitante'}</Heading>
          </div>
          <Avatar name={user?.name} size="md" />
        </header>

        <section className="home__section home__section--hero">
          <WellnessCard
            score={auryaIndex}
            label="Índice Aurya"
            message={evolutionMessage}
            level={level}
          />
        </section>

        <section className="home__section home__section--dual-cta">
          <Link to={ROUTES.CHALLENGES} className="home__evolution-cta aurya-card">
            <div className="home__evolution-cta-text">
              <Text variant="overline" color="muted">Sua evolução</Text>
              <Heading level={4}>Continuar Evolução</Heading>
              <Text variant="caption" color="secondary">
                Desafios, sequência e conquistas te aguardam
              </Text>
            </div>
            <span className="home__evolution-cta-arrow" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>

          <Link to={ROUTES.CLUB} className="home__club-cta aurya-card">
            <div className="home__club-cta-text">
              <Text variant="overline" color="gold">Clube Aurya</Text>
              <Heading level={4}>{mockClubUser.pointsBalance} Pontos</Heading>
              <Text variant="caption" color="secondary">
                Benefícios exclusivos para resgate
              </Text>
            </div>
            <span className="home__evolution-cta-arrow" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </section>

        <section className="home__section">
          <MissionCard
            tasks={dailyMission.tasks}
            reward={dailyMission.reward}
          />
        </section>

        <section className="home__section">
          <StreakCard days={streak.days} message={streak.message} />
        </section>

        <section className="home__section">
          <ExperienceCard experience={nextExperience} />
        </section>

        <section className="home__section">
          <Text variant="overline" color="muted" className="home__section-label">
            Acesso rápido
          </Text>
          <div className="home__actions">
            {quickActions.map((action) => (
              <QuickActionButton
                key={action.id}
                label={action.label}
                icon={action.icon}
              />
            ))}
          </div>
        </section>

        <section className="home__section home__section--last">
          <EvolutionCard
            title={skinEvolution.title}
            percentage={skinEvolution.percentage}
            since={skinEvolution.since}
            chartData={skinEvolution.chartData}
          />
        </section>
      </div>
    </AppLayout>
  )
}
