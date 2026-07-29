import Text from '../ui/Text'
import './EvolutionSummary.css'

export default function EvolutionSummary({ summary }) {
  if (!summary) return null

  return (
    <section className="evolution-summary aurya-card" aria-label="Resumo da evolução">
      <Text variant="overline" color="muted">Sua história até aqui</Text>
      <p className="evolution-summary__text">{summary}</p>
    </section>
  )
}
