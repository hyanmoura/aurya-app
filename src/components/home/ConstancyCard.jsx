import { memo } from 'react'
import Text from '../ui/Text'
import {
  getStreakBreakCopy,
  getStreakHumanized,
  getStreakMessage,
  isStreakBroken,
} from '../../services/streakService'
import { getLocalDateString } from '../../utils/dateUtils'
import './ConstancyCard.css'

function ConstancyCard({
  currentStreak,
  bestStreak,
  lastActivityDate,
  animateIncrease = false,
}) {
  const broken = isStreakBroken(
    { currentStreak, bestStreak, lastActivityDate },
    getLocalDateString(),
  )
  const breakCopy = getStreakBreakCopy()
  const rangeMessage = getStreakMessage(currentStreak)
  const humanized = getStreakHumanized(currentStreak)

  let primaryMessage = rangeMessage
  if (broken && currentStreak === 0) {
    primaryMessage = breakCopy.message
  } else if (humanized) {
    primaryMessage = humanized
  }

  return (
    <article className="constancy-card aurya-card" aria-label="Sua constância">
      <p
        className={`constancy-card__value${animateIncrease ? ' constancy-card__value--pulse' : ''}`}
        aria-live="polite"
      >
        {currentStreak}
      </p>
      <Text variant="overline" color="muted" className="constancy-card__label">
        {currentStreak === 1 ? 'dia cuidando de você' : 'dias cuidando de você'}
      </Text>

      {broken && currentStreak === 0 && (
        <Text variant="body" color="secondary" className="constancy-card__break-title">
          {breakCopy.title}
        </Text>
      )}

      <Text variant="body" color="secondary" className="constancy-card__message">
        {primaryMessage}
      </Text>

      {currentStreak > 0 && (
        <Text variant="caption" color="muted" className="constancy-card__quote">
          Cada pequeno passo fortalece quem você está se tornando.
        </Text>
      )}

      {currentStreak > 0 && humanized && (
        <Text variant="caption" color="muted" className="constancy-card__submessage">
          {rangeMessage}
        </Text>
      )}

      {bestStreak > 0 && (
        <div className="constancy-card__best">
          <Text variant="caption" color="muted">Maior sequência</Text>
          <Text variant="label">{bestStreak} {bestStreak === 1 ? 'dia' : 'dias'}</Text>
        </div>
      )}
    </article>
  )
}

export default memo(ConstancyCard)
