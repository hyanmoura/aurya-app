import '../ui/Button.css'
import './ChallengeCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import Badge from '../ui/Badge'

const ICONS = {
  hydration: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3c-4 6-6 9-6 12a6 6 0 1012 0c0-3-2-6-6-12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  sun: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  movement: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 18V6M4 18h16M8 14l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sleep: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 14A8 8 0 1111 6.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  skincare: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 3h8l1 2h3v14H4V5h3l1-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
}

const STATUS_LABELS = {
  completed: 'Concluída',
  pending: 'Pendente',
}

const STATUS_VARIANTS = {
  completed: 'success',
  pending: 'outline',
}

export default function ChallengeCard({
  icon = 'hydration',
  title,
  description,
  xp,
  points,
  status = 'pending',
  onComplete,
  showConfirmation = false,
  confirmationXp,
  confirmationPoints,
}) {
  const isCompleted = status === 'completed'

  return (
    <article className={`challenge-card aurya-card challenge-card--${status}`}>
      <span className="challenge-card__icon">{ICONS[icon] || ICONS.hydration}</span>

      <div className="challenge-card__content">
        <div className="challenge-card__header">
          <Heading level={4} className="challenge-card__title">{title}</Heading>
          <Badge variant={STATUS_VARIANTS[status] || 'outline'}>
            {STATUS_LABELS[status] || 'Pendente'}
          </Badge>
        </div>

        <Text variant="caption" color="secondary">{description}</Text>

        <Text variant="label" color="gold" className="challenge-card__xp">
          +{xp} XP · +{points} Pontos
        </Text>

        {showConfirmation && (
          <Text variant="caption" color="gold" className="challenge-card__confirmation" role="status">
            Recompensa registrada · +{confirmationXp} XP · +{confirmationPoints} Pontos
          </Text>
        )}

        <div className="challenge-card__actions">
          {isCompleted ? (
            <span className="challenge-card__done btn btn--outline btn--sm btn--full">
              Concluída
            </span>
          ) : (
            <button
              type="button"
              className="challenge-card__complete btn btn--primary btn--sm btn--full"
              onClick={onComplete}
            >
              Concluir missão
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
