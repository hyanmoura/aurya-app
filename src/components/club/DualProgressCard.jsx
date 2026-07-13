import './DualProgressCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function DualProgressCard({ level, pointsBalance }) {
  const xpProgress = Math.round((level.currentXp / level.maxXp) * 100)
  const xpRemaining = level.maxXp - level.currentXp

  return (
    <section className="dual-progress aurya-card">
      <Heading level={4} className="dual-progress__title">Sua evolução</Heading>

      <div className="dual-progress__grid">
        <div className="dual-progress__column">
          <Text variant="overline" color="muted">Evolução</Text>
          <Text variant="caption" color="secondary" className="dual-progress__sublabel">XP</Text>
          <span className="dual-progress__level-name">{level.emoji} {level.name}</span>
          <Text variant="label">{level.currentXp} XP</Text>
          <div className="dual-progress__bar">
            <div className="dual-progress__bar-fill" style={{ width: `${xpProgress}%` }} />
          </div>
          <Text variant="caption" color="muted">
            {xpRemaining} XP para {level.nextLevel}
          </Text>
        </div>

        <div className="dual-progress__divider" />

        <div className="dual-progress__column">
          <Text variant="overline" color="muted">Benefícios</Text>
          <Text variant="caption" color="secondary" className="dual-progress__sublabel">Pontos Aurya</Text>
          <span className="dual-progress__points-value">{pointsBalance}</span>
          <Text variant="label" color="gold">disponíveis</Text>
          <Text variant="caption" color="muted" className="dual-progress__note">
            Acumulados na sua jornada
          </Text>
        </div>
      </div>
    </section>
  )
}
