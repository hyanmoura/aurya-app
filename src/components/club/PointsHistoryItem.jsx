import './PointsHistoryItem.css'
import Text from '../ui/Text'

export default function PointsHistoryItem({ type, amount, label, date }) {
  const isEarn = type === 'earn'

  return (
    <div className="points-history-item">
      <div className="points-history-item__icon" aria-hidden="true">
        {isEarn ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div className="points-history-item__content">
        <Text variant="label">{label}</Text>
        <Text variant="caption" color="muted">{date}</Text>
      </div>
      <Text
        variant="label"
        color={isEarn ? 'gold' : 'secondary'}
        className="points-history-item__amount"
      >
        {isEarn ? '+' : ''}{amount}
      </Text>
    </div>
  )
}
