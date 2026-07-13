import './StreakCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function StreakCard({ days, message }) {
  return (
    <div className="streak-card aurya-card">
      <div className="streak-card__header">
        <span className="streak-card__emoji" aria-hidden="true">🔥</span>
        <Heading level={4}>Sequência</Heading>
      </div>
      <Text variant="body" color="secondary">{message || `${days} dias consecutivos cuidando da sua pele.`}</Text>
      <div className="streak-card__days">
        {Array.from({ length: Math.min(days, 7) }, (_, i) => (
          <span
            key={i}
            className={`streak-card__dot${i < days ? ' streak-card__dot--active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
