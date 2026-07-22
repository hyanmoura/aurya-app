import './JourneySummary.css'
import Text from '../ui/Text'

export default function JourneySummary({
  levelName,
  levelEmoji,
  xp,
  streak,
  completedMissions,
  totalMissions,
}) {
  return (
    <section className="journey-summary aurya-card">
      <div className="journey-summary__primary">
        <Text variant="overline" color="muted">Nível atual</Text>
        <Text variant="label" className="journey-summary__level">
          {levelEmoji} {levelName}
        </Text>
      </div>

      <div className="journey-summary__grid">
        <div className="journey-summary__stat">
          <Text variant="label">{xp}</Text>
          <Text variant="caption" color="muted">XP total</Text>
        </div>
        <div className="journey-summary__stat">
          <Text variant="label">{streak}</Text>
          <Text variant="caption" color="muted">Constância</Text>
        </div>
        <div className="journey-summary__stat">
          <Text variant="label">{completedMissions}/{totalMissions}</Text>
          <Text variant="caption" color="muted">Missões</Text>
        </div>
      </div>
    </section>
  )
}
