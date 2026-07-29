import Text from '../ui/Text'
import './WeeklyThought.css'

export default function WeeklyThought({ thought }) {
  if (!thought) return null

  return (
    <section className="weekly-thought" aria-label="Frase da semana">
      <Text variant="overline" color="muted">Frase da semana</Text>
      <blockquote className="weekly-thought__quote">
        <p>{thought}</p>
      </blockquote>
    </section>
  )
}
