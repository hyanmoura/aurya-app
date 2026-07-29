import Text from '../ui/Text'
import Heading from '../ui/Heading'
import './TimeMemoryCard.css'

export default function TimeMemoryCard({ memory }) {
  if (!memory) return null

  return (
    <article className="time-memory aurya-card" aria-label={memory.title}>
      <div className="time-memory__icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="time-memory__content">
        <Text variant="overline" color="gold">Memória do tempo</Text>
        <Heading level={4}>{memory.title}</Heading>
        <Text variant="body" color="secondary">{memory.message}</Text>
      </div>
    </article>
  )
}
