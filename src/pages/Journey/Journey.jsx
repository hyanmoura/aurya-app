import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import { ActivityTimelineItem, JourneySummary } from '../../components/journey'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import '../../components/ui/Button.css'
import useProgress from '../../hooks/useProgress'
import useUserProfile from '../../hooks/useUserProfile'
import { filterActivityHistory } from '../../utils/activityHistory'
import { ROUTES } from '../../utils/constants'
import './Journey.css'

const FILTERS = [
  { id: 'all', label: 'Tudo' },
  { id: 'missions', label: 'Missões' },
  { id: 'checkins', label: 'Check-ins' },
  { id: 'achievements', label: 'Conquistas' },
]

export default function Journey() {
  const [activeFilter, setActiveFilter] = useState('all')
  const {
    xp,
    level,
    completedTodayCount,
    dailyMissions,
    activityHistory,
  } = useProgress()
  const { streak } = useUserProfile()

  const filteredHistory = useMemo(
    () => filterActivityHistory(activityHistory, activeFilter),
    [activityHistory, activeFilter],
  )

  const hasHistory = activityHistory.length > 0

  return (
    <AppLayout>
      <div className="journey">
        <header className="journey__hero motion-stagger">
          <Heading level={2}>Sua Jornada</Heading>
          <Text variant="body" color="secondary" className="journey__subtitle">
            Cada escolha de cuidado constrói uma nova versão de você.
          </Text>
          <Link to={ROUTES.EVOLUTION} className="journey__evolution-link">
            Ver minha evolução
          </Link>
        </header>

        <div className="journey__body motion-stagger">
          <JourneySummary
            levelName={level.name}
            levelEmoji={level.emoji}
            xp={xp}
            streak={streak.currentStreak}
            completedMissions={completedTodayCount}
            totalMissions={dailyMissions.length}
          />

          {hasHistory && (
            <div className="journey__filters">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`aurya-selectable aurya-selectable--chip${activeFilter === filter.id ? ' aurya-selectable--selected' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          )}

          {hasHistory ? (
            <section className="journey__timeline motion-stagger-grid" aria-label="Histórico de evolução">
              {filteredHistory.length > 0 ? (
                filteredHistory.map((event, index) => (
                  <ActivityTimelineItem
                    key={event.id}
                    event={event}
                    isLast={index === filteredHistory.length - 1}
                  />
                ))
              ) : (
                <div className="journey__filter-empty aurya-card">
                  <Text variant="caption" color="secondary">
                    Nenhum evento nesta categoria.
                  </Text>
                </div>
              )}
            </section>
          ) : (
            <section className="journey__empty aurya-card">
              <Heading level={4}>Sua evolução começa com a primeira escolha.</Heading>
              <Text variant="body" color="secondary">
                Conclua sua primeira missão e acompanhe aqui cada conquista.
              </Text>
              <Link to={ROUTES.CHALLENGES} className="journey__empty-cta btn btn--primary btn--md">
                Ver missões
              </Link>
            </section>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
