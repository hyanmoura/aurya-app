import './JourneyStepCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import Badge from '../ui/Badge'

const STATUS_LABELS = {
  completed: 'Concluído',
  active: 'Em andamento',
  upcoming: 'Próximo',
}

const STATUS_VARIANTS = {
  completed: 'success',
  active: 'default',
  upcoming: 'outline',
}

export default function JourneyStepCard({ step, isLast = false }) {
  const { phase, title, description, status, date, progress } = step

  return (
    <div className={`journey-step journey-step--${status}${isLast ? ' journey-step--last' : ''}`}>
      <div className="journey-step__timeline">
        <div className={`journey-step__dot journey-step__dot--${status}`} />
        {!isLast && <div className="journey-step__line" />}
      </div>
      <div className="journey-step__content">
        <div className="journey-step__header">
          <Text variant="overline" color="gold">{phase}</Text>
          <Badge variant={STATUS_VARIANTS[status]}>{STATUS_LABELS[status]}</Badge>
        </div>
        <Heading level={3} className="journey-step__title">{title}</Heading>
        <Text variant="caption" color="secondary">{description}</Text>
        <Text variant="caption" color="muted" className="journey-step__date">{date}</Text>
        {progress != null && status === 'active' && (
          <div className="journey-step__progress">
            <div className="journey-step__progress-bar">
              <div
                className="journey-step__progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <Text variant="caption" color="gold">{progress}% da evolução</Text>
          </div>
        )}
      </div>
    </div>
  )
}
