import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import {
  ChallengeHero,
  ProgressReward,
  ChallengeCard,
  WeekStreak,
  AchievementBadge,
} from '../../components/challenges'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import { mockChallengesData } from '../../services/mockData'
import { mockClubUser } from '../../services/mockClubData'
import { ROUTES } from '../../utils/constants'
import './Challenges.css'

export default function Challenges() {
  const { hero, weeklyChallenge, dailyChallenges, streak, achievements } = mockChallengesData

  return (
    <AppLayout>
      <div className="challenges">
        <section className="challenges__section">
          <ChallengeHero
            title={hero.title}
            subtitle={hero.subtitle}
            level={hero.level}
          />
        </section>

        <section className="challenges__section">
          <ProgressReward
            subtitle={weeklyChallenge.subtitle}
            title={weeklyChallenge.title}
            tasks={weeklyChallenge.tasks}
            progress={weeklyChallenge.progress}
            reward={weeklyChallenge.reward}
          />
        </section>

        <section className="challenges__section">
          <Link to={ROUTES.CLUB} className="challenges__club-link aurya-card">
            <div>
              <Text variant="overline" color="gold">Clube Aurya</Text>
              <Heading level={4}>{mockClubUser.pointsBalance} Pontos disponíveis</Heading>
              <Text variant="caption" color="secondary">
                Resgate benefícios exclusivos
              </Text>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </section>

        <section className="challenges__section">
          <Text variant="overline" color="muted" className="challenges__label">
            Desafios Diários
          </Text>
          <div className="challenges__daily">
            {dailyChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} {...challenge} />
            ))}
          </div>
        </section>

        <section className="challenges__section">
          <WeekStreak
            totalDays={streak.totalDays}
            message={streak.message}
            weekDays={streak.weekDays}
          />
        </section>

        <section className="challenges__section challenges__section--last">
          <Text variant="overline" color="muted" className="challenges__label">
            Conquistas Recentes
          </Text>
          <div className="challenges__achievements">
            {achievements.map((achievement) => (
              <AchievementBadge key={achievement.id} {...achievement} />
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  )
}
