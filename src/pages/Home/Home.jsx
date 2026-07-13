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
