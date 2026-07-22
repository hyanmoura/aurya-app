import './ActivityTimelineItem.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import { formatRelativeTime } from '../../utils/activityHistory'

const TYPE_ICONS = {
  mission_completed: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  level_up: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7L2 9.4h7.6L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  reward_unlocked: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="8" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8V5a2 2 0 10-4 0v3M12 8h4M8 8h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  streak: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 22c-4-2-7-5-7-10 0-4 3-6 5-8 1 2 2 3 2 5 0-3 2-5 4-6 2 3 3 5 3 9 0 5-3 8-7 10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  daily_check_in: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export default function ActivityTimelineItem({ event, isLast = false }) {
  const { type, title, description, xp, points, createdAt } = event
  const hasReward = xp > 0 || points > 0

  return (
    <article className={`activity-item${isLast ? ' activity-item--last' : ''}`}>
      <div className="activity-item__rail">
        <span className="activity-item__icon">{TYPE_ICONS[type] || TYPE_ICONS.mission_completed}</span>
        {!isLast && <span className="activity-item__line" aria-hidden="true" />}
      </div>

      <div className="activity-item__content aurya-card">
        <div className="activity-item__header">
          <Text variant="overline" color="muted">{title}</Text>
          <Text variant="caption" color="muted">{formatRelativeTime(createdAt)}</Text>
        </div>

        <Heading level={4} className="activity-item__description">{description}</Heading>

        {hasReward && (
          <Text variant="label" color="gold" className="activity-item__reward">
            {xp > 0 && `+${xp} XP`}
            {xp > 0 && points > 0 && ' · '}
            {points > 0 && `+${points} Pontos`}
          </Text>
        )}
      </div>
    </article>
  )
}
