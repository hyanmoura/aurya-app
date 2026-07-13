import './EvolutionCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

function MiniChart({ data = [] }) {
  if (data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const width = 120
  const height = 40
  const padding = 2

  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - padding * 2)
    const y = height - padding - ((value - min) / range) * (height - padding * 2)
    return `${x},${y}`
  }).join(' ')

  return (
    <svg
      className="evolution-card__chart"
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function EvolutionCard({ title, percentage, since, chartData }) {
  return (
    <div className="evolution-card aurya-card">
      <div className="evolution-card__content">
        <Text variant="overline" color="muted">{title}</Text>
        <div className="evolution-card__metric">
          <Heading level={2} className="evolution-card__percentage">
            +{percentage}%
          </Heading>
          <Text variant="caption" color="secondary">{since}</Text>
        </div>
      </div>
      <MiniChart data={chartData} />
    </div>
  )
}
