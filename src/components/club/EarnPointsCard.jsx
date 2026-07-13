import './EarnPointsCard.css'
import Text from '../ui/Text'

const ICONS = {
  daily: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  weekly: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 18V6M4 18h16M8 14l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  streak: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 22c-4-2-7-5-7-10 0-4 3-6 5-8 1 2 2 3 2 5 0-3 2-5 4-6 2 3 3 5 3 9 0 5-3 8-7 10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  protocol: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  referral: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 20c0-3 3-5 7-5M15 8h6M18 5v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  review: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7L2 9.4h7.6L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
}

export default function EarnPointsCard({ action, xp, points, icon = 'daily' }) {
  return (
    <div className="earn-points-card">
      <span className="earn-points-card__icon">{ICONS[icon] || ICONS.daily}</span>
      <div className="earn-points-card__content">
        <Text variant="label">{action}</Text>
        <div className="earn-points-card__rewards">
          {xp != null && (
            <Text variant="caption" color="muted">+{xp} XP</Text>
          )}
          {xp != null && points != null && (
            <span className="earn-points-card__sep" aria-hidden="true">·</span>
          )}
          {points != null && (
            <Text variant="caption" color="gold">+{points} Pontos</Text>
          )}
        </div>
      </div>
    </div>
  )
}
