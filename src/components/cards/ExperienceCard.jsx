import './ExperienceCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function ExperienceCard({ experience }) {
  const { protocol, date, time, duration, specialist, role } = experience

  return (
    <div className="experience-card aurya-card">
      <Text variant="overline" color="muted" className="experience-card__label">
        Próxima Experiência
      </Text>

      <Heading level={3} className="experience-card__protocol">{protocol}</Heading>

      <ul className="experience-card__details">
        <li>
          <Text variant="caption" color="muted">Data</Text>
          <Text variant="label">{date}</Text>
        </li>
        <li>
          <Text variant="caption" color="muted">Horário</Text>
          <Text variant="label">{time}</Text>
        </li>
        <li>
          <Text variant="caption" color="muted">Duração</Text>
          <Text variant="label">{duration}</Text>
        </li>
        <li className="experience-card__specialist">
          <Text variant="caption" color="muted">{role}</Text>
          <Text variant="label">{specialist}</Text>
        </li>
      </ul>
    </div>
  )
}
