import './ChallengeHero.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function ChallengeHero({ title, subtitle, level, compact = false }) {
  const xpProgress = Math.round((level.currentXp / level.maxXp) * 100)
  const xpRemaining = level.maxXp - level.currentXp

  if (compact) {
    return (
      <header className="challenge-hero challenge-hero--compact">
        <Heading level={2}>{title}</Heading>
        <div className="challenge-hero__chip">
          <span className="challenge-hero__level-name">
            {level.emoji} {level.name}
          </span>
          <Text variant="caption" color="muted">·</Text>
          <Text variant="label">{level.currentXp} XP</Text>
        </div>
      </header>
    )
  }

  return (
    <header className="challenge-hero aurya-card">
      <div className="challenge-hero__intro">
        <Heading level={2}>{title}</Heading>
        {subtitle && (
          <Text variant="body" color="secondary" className="challenge-hero__subtitle">
            {subtitle}
          </Text>
        )}
      </div>

      <div className="challenge-hero__level">
        <div className="challenge-hero__level-row">
          <Text variant="overline" color="muted">Nível Atual</Text>
          <span className="challenge-hero__level-name">
            {level.emoji} {level.name}
          </span>
        </div>

        <div className="challenge-hero__xp-row">
          <Text variant="overline" color="muted">XP Atual</Text>
          <Text variant="label">{level.currentXp} XP</Text>
        </div>

        <div className="challenge-hero__next-row">
          <Text variant="caption" color="muted">Próximo nível</Text>
          <Text variant="label" color="gold">{level.nextLevel}</Text>
        </div>

        <div className="challenge-hero__bar">
          <div
            className="challenge-hero__bar-fill"
            style={{ width: `${xpProgress}%` }}
          />
        </div>

        <Text variant="caption" color="muted" className="challenge-hero__hint">
          {xpRemaining} XP para alcançar {level.nextLevel}
        </Text>
      </div>
    </header>
  )
}
