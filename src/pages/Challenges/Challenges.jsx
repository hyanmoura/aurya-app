import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import {
  ChallengeHero,
  ProgressReward,
  ChallengeCard,
} from '../../components/challenges'
import Text from '../../components/ui/Text'
import { mockChallengesData } from '../../services/mockData'
import { ROUTES } from '../../utils/constants'
import './Challenges.css'

export default function Challenges() {
  const { hero, weeklyChallenge, dailyChallenges } = mockChallengesData
  const featuredDaily = dailyChallenges.find((c) => c.status !== 'completed') || dailyChallenges[0]

  return (
    <AppLayout>
      <div className="challenges">
        <section className="challenges__section challenges__section--header">
          <ChallengeHero
            title={hero.title}
            level={hero.level}
            compact
          />
        </section>

        <section className="challenges__section">
          <ProgressReward
            subtitle={weeklyChallenge.subtitle}
            title={weeklyChallenge.title}
            tasks={weeklyChallenge.tasks}
            progress={weeklyChallenge.progress}
            compact
          />
        </section>

        {featuredDaily && (
          <section className="challenges__section">
            <Text variant="overline" color="muted" className="challenges__label">
              Hoje
            </Text>
            <ChallengeCard {...featuredDaily} />
          </section>
        )}

        <section className="challenges__section challenges__section--last">
          <Link to={ROUTES.CLUB} className="challenges__secondary-link">
            Resgatar pontos no Clube Aurya
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </section>
      </div>
    </AppLayout>
  )
}
