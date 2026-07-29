import Text from '../ui/Text'
import Heading from '../ui/Heading'
import { formatDisplayDate } from '../../utils/dateUtils'
import './EvolutionHighlight.css'

export default function EvolutionHighlight({ highlight }) {
  if (!highlight) return null

  return (
    <section className="evolution-highlight aurya-card" aria-label="Destaque da evolução">
      <div className="evolution-highlight__badge">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7L2 9.4h7.6L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <Text variant="overline" color="gold">Destaque</Text>
      </div>
      <Heading level={4}>{highlight.title}</Heading>
      <Text variant="body" color="secondary">{highlight.message}</Text>
      {highlight.date && (
        <Text variant="caption" color="muted" className="evolution-highlight__date">
          {formatDisplayDate(highlight.date)}
        </Text>
      )}
    </section>
  )
}
