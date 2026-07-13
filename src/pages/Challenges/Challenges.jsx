import AppLayout from '../../components/layout/AppLayout'
import {
  ChallengeHero,
  ProgressReward,
  ChallengeCard,
  WeekStreak,
  AchievementBadge,
} from '../../components/challenges'
import Text from '../../components/ui/Text'
import { mockChallengesData } from '../../services/mockData'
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
