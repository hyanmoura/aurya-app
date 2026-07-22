import './WellnessCard.css'
import Text from '../ui/Text'
import useCountUp from '../../hooks/useCountUp'

const RING_RADIUS = 88
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export default function WellnessCard({
  score,
  label = 'Índice Aurya',
  message = 'Sua evolução está excelente.',
  delta = null,
  level,
  compact = false,
  home = false,
  animate = false,
}) {
  const animatedScore = useCountUp(score, 900, animate)
  const displayScore = animate ? animatedScore : score
  const progress = Math.min(Math.max(displayScore, 0), 100)
  const strokeDashoffset = RING_CIRCUMFERENCE - (progress / 100) * RING_CIRCUMFERENCE

  const xpProgress = level
    ? Math.round((level.currentXp / level.maxXp) * 100)
    : 0

  const xpRemaining = level ? level.maxXp - level.currentXp : 0

  return (
    <div className={`wellness-card aurya-card${compact ? ' wellness-card--compact' : ''}${home ? ' wellness-card--home' : ''}`}>
      <Text variant="overline" color="muted" className="wellness-card__label">
        {label}
      </Text>

      {delta && (
        <Text variant="caption" color="muted" className="wellness-card__delta">
          {delta}
        </Text>
      )}

      <div className="wellness-card__ring-wrapper">
        <svg
          className="wellness-card__ring"
          viewBox="0 0 200 200"
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r={RING_RADIUS}
            className="wellness-card__ring-track"
          />
          <circle
            cx="100"
            cy="100"
            r={RING_RADIUS}
            className="wellness-card__ring-progress"
            style={{
              strokeDasharray: RING_CIRCUMFERENCE,
              strokeDashoffset,
            }}
          />
        </svg>
        <div className="wellness-card__score-center">
          <span className="wellness-card__score">{displayScore}</span>
        </div>
      </div>

      {message && (
        <Text variant="body" color="secondary" className="wellness-card__message">
          {message}
        </Text>
      )}

      {level && !compact && (
        <div className="wellness-card__level">
          <div className="wellness-card__level-header">
            <Text variant="overline" color="muted">Nível Atual</Text>
            <span className="wellness-card__level-name">
              {level.emoji} {level.name}
            </span>
          </div>

          <div className="wellness-card__xp-row">
            <Text variant="overline" color="muted">XP</Text>
            <Text variant="label">
              {level.currentXp} / {level.maxXp}
            </Text>
          </div>

          <div className="wellness-card__xp-bar">
            <div
              className="wellness-card__xp-fill"
              style={{ width: `${xpProgress}%` }}
            />
          </div>

          <Text variant="caption" color="muted" className="wellness-card__xp-hint">
            Faltam {xpRemaining} XP para alcançar o nível {level.nextLevel}.
          </Text>
        </div>
      )}
    </div>
  )
}
