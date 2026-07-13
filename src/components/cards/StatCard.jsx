import './StatCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function StatCard({ title, subtitle, progress, onClick }) {
  const Tag = onClick ? 'button' : 'div'

  return (
    <Tag className="stat-card" onClick={onClick} type={onClick ? 'button' : undefined}>
      <div className="stat-card__content">
        <Heading level={4}>{title}</Heading>
        <Text variant="caption" color="secondary">{subtitle}</Text>
      </div>
      {progress != null && (
        <div className="stat-card__progress">
          <svg viewBox="0 0 36 36" className="stat-card__ring">
            <circle cx="18" cy="18" r="15.5" className="stat-card__ring-bg" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              className="stat-card__ring-fill"
              style={{
                strokeDasharray: `${(progress / 100) * 97.4} 97.4`,
              }}
            />
          </svg>
          <span className="stat-card__progress-value">{progress}%</span>
        </div>
      )}
    </Tag>
  )
}
