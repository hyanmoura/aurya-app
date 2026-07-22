import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import WellnessCard from '../../components/cards/WellnessCard'
import MissionCard from '../../components/cards/MissionCard'
import CheckInCard from '../../components/home/CheckInCard'
import ConstancyCard from '../../components/home/ConstancyCard'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import Avatar from '../../components/ui/Avatar'
import { useAuth } from '../../hooks/useAuth'
import useProgress from '../../hooks/useProgress'
import useUserProfile from '../../hooks/useUserProfile'
import { mockHomeData } from '../../services/mockData'
import { getIndexMessage, getIndexDeltaLabel } from '../../utils/auryaIndex'
import { getFirstName, getTimeGreeting } from '../../utils/greeting'
import { ROUTES } from '../../utils/constants'
import './Home.css'

export default function Home() {
  const { user } = useAuth()
  const {
    profile,
    streak,
    hasCompletedTodayCheckIn,
    getLatestCheckIn,
  } = useUserProfile()

  const displayName = profile.onboardingCompleted
    ? getFirstName(profile.name)
    : getFirstName(user?.name)
  const greeting = getTimeGreeting()
  const auryaIndex = profile.auryaIndex ?? mockHomeData.auryaIndex
  const evolutionMessage = profile.auryaIndex != null
    ? getIndexMessage(profile.auryaIndex)
    : mockHomeData.evolutionMessage
  const checkInCompleted = hasCompletedTodayCheckIn()
  const latestCheckIn = getLatestCheckIn()
  const indexDelta = checkInCompleted ? getIndexDeltaLabel(latestCheckIn) : null
  const {
    auryaPoints,
    dailyMissionTasks,
    nextPendingMission,
  } = useProgress()

  const prevStreakRef = useRef(streak.currentStreak)
  const [animateStreak, setAnimateStreak] = useState(false)

  useEffect(() => {
    if (streak.currentStreak > prevStreakRef.current) {
      setAnimateStreak(true)
      prevStreakRef.current = streak.currentStreak
    }
  }, [streak.currentStreak])

  return (
    <AppLayout>
      <div className="home motion-stagger">
        <header className="home__greeting">
          <div>
            <Text variant="overline" color="muted">{greeting},</Text>
            <Heading level={2}>{displayName}</Heading>
          </div>
          <Avatar name={profile.name || user?.name} size="md" />
        </header>

        <section className="home__section home__section--constancy">
          <ConstancyCard
            currentStreak={streak.currentStreak}
            bestStreak={streak.bestStreak}
            lastActivityDate={streak.lastActivityDate}
            animateIncrease={animateStreak}
          />
        </section>

        <section className="home__section home__section--mission">
          <MissionCard
            tasks={dailyMissionTasks}
            reward={nextPendingMission?.xp}
            primary
            ctaTo={ROUTES.CHALLENGES}
            ctaLabel="Continuar minha evolução"
          />
        </section>

        <section className="home__section home__section--checkin">
          <CheckInCard
            completed={checkInCompleted}
            auryaIndex={auryaIndex}
            latestCheckIn={latestCheckIn}
          />
        </section>

        <section className="home__section home__section--index">
          <WellnessCard
            score={auryaIndex}
            label="Índice Aurya"
            message={evolutionMessage}
            delta={indexDelta}
            compact
            home
            animate
          />
        </section>

        <section className="home__section home__section--links">
          <Link to={ROUTES.CLUB} className="home__secondary-link">
            {auryaPoints} pontos · Clube Aurya
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link to={ROUTES.SHOP} className="home__secondary-link">
            Explorar a Loja
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </section>
      </div>
    </AppLayout>
  )
}
