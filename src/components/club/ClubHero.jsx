import './ClubHero.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import PointsBalance from './PointsBalance'

export default function ClubHero({ title, subtitle, memberLabel, pointsBalance, compact = false }) {
  return (
    <header className={`club-hero aurya-card${compact ? ' club-hero--compact' : ''}`}>
      <div className="club-hero__intro">
        <Text variant="overline" color="muted">{memberLabel}</Text>
        <Heading level={2}>{title}</Heading>
        {!compact && subtitle && (
          <Text variant="body" color="secondary" className="club-hero__subtitle">
            {subtitle}
          </Text>
        )}
      </div>
      <PointsBalance balance={pointsBalance} />
    </header>
  )
}
