import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import {
  ChallengeHero,
  ProgressReward,
  ChallengeCard,
} from '../../components/challenges'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import { mockChallengesData } from '../../services/mockData'
import useProgress from '../../hooks/useProgress'
import { ROUTES } from '../../utils/constants'
import './Challenges.css'

export default function Challenges() {
  const { hero, weeklyChallenge } = mockChallengesData
  const {
    xp,
    level,
    completeMission,
    nextPendingMission,
    allDailyMissionsComplete,
    lastReward,
    getDailyChallengeStatus,
  } = useProgress()

  const heroLevel = {
    ...hero.level,
    name: level.name,
    emoji: level.emoji,
    currentXp: xp,
    maxXp: level.maxXp,
    nextLevel: level.nextLevel,
  }

  const handleComplete = () => {
    if (!nextPendingMission) return
    completeMission(nextPendingMission.id)
  }

  return (
    <AppLayout>
      <div className="challenges motion-stagger">
        <section className="challenges__section challenges__section--header">
          <ChallengeHero
            title={hero.title}
            level={heroLevel}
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

        <section className="challenges__section">
          <Text variant="overline" color="muted" className="challenges__label">
            Hoje
          </Text>

          {allDailyMissionsComplete ? (
            <div className="challenges__day-complete aurya-card">
              <Heading level={4}>Sua evolução de hoje está completa.</Heading>
              <Text variant="caption" color="secondary">
                Todas as missões diárias foram concluídas.
              </Text>
            </div>
          ) : nextPendingMission && (
            <ChallengeCard
              {...nextPendingMission}
              status={getDailyChallengeStatus(nextPendingMission.id)}
              onComplete={handleComplete}
              showConfirmation={lastReward?.missionId === nextPendingMission.id}
              confirmationXp={lastReward?.xp}
              confirmationPoints={lastReward?.points}
            />
          )}
        </section>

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
