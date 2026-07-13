import './AchievementBadge.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function AchievementBadge({ title, description, date }) {
  return (
    <article className="achievement-badge">
      <span className="achievement-badge__icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 14.5L7 21l5-2.5L17 21l-1.5-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="achievement-badge__content">
        <Heading level={4} className="achievement-badge__title">{title}</Heading>
        <Text variant="caption" color="secondary">{description}</Text>
        {date && (
          <Text variant="caption" color="muted" className="achievement-badge__date">{date}</Text>
        )}
      </div>
    </article>
  )
}
