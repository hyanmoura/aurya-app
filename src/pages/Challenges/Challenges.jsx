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
import useUserProfile from '../../hooks/useUserProfile'
import { ROUTES } from '../../utils/constants'
import './Challenges.css'

function getDailyMotivation(completed, total) {
  const remaining = total - completed
  if (remaining === 0) return 'Sua evolução de hoje está completa.'
  if (remaining === 1) return 'Falta pouco para completar sua semana.'
  if (completed >= 3) return 'Você está construindo constância real.'
  return 'Cada passo conta na sua jornada.'
}

export default function Challenges() {
  const { hero, weeklyChallenge } = mockChallengesData
  const {
    xp,
    level,
    completeMission,
    nextPendingMission,
    allDailyMissionsComplete,
    completedTodayCount,
    dailyMissions,
    lastReward,
    getDailyChallengeStatus,
    recordStreakMilestones,
  } = useProgress()
  const { recordStreakActivity } = useUserProfile()

  const heroLevel = {
    ...hero.level,
    name: level.name,
    emoji: level.emoji,
    currentXp: xp,
    maxXp: level.maxXp,
    nextLevel: level.nextLevel,
  }

  const dailyMotivation = getDailyMotivation(completedTodayCount, dailyMissions.length)

  const handleComplete = () => {
    if (!nextPendingMission) return
    const result = completeMission(nextPendingMission.id)
    if (!result.success) return

    const streakResult = recordStreakActivity()
    if (streakResult?.newMilestones?.length) {
      recordStreakMilestones(streakResult.newMilestones)
    }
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
          <Text variant="caption" color="gold" className="challenges__motivation">
            {dailyMotivation}
          </Text>

          {allDailyMissionsComplete ? (
            <div className="challenges__day-complete aurya-card">
              <Heading level={4}>Mais um dia de evolução concluído.</Heading>
              <Text variant="caption" color="secondary">
                Volte amanhã para novos passos.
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
            Viver experiências no Clube Aurya
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </section>
      </div>
    </AppLayout>
  )
}
