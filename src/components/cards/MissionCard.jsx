import './MissionCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

function TaskCheckbox({ completed, label }) {
  return (
    <span
      className={`mission-card__check${completed ? ' mission-card__check--done' : ''}`}
      aria-hidden="true"
    >
      {completed ? (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="10" fill="var(--color-gold-subtle)" stroke="var(--color-gold)" strokeWidth="1.5" />
          <path d="M7 11l2.5 2.5L15 8" stroke="var(--color-gold-dark)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="10" stroke="var(--color-border)" strokeWidth="1.5" />
        </svg>
      )}
      <span className="sr-only">{completed ? 'Concluída' : 'Pendente'}: {label}</span>
    </span>
  )
}

export default function MissionCard({ title = 'Missão do Dia', tasks = [], reward, compact = false }) {
  const completedCount = tasks.filter((t) => t.completed).length

  if (compact) {
    return (
      <div className="mission-card mission-card--compact aurya-card">
        <div className="mission-card__compact-row">
          <div>
            <Text variant="overline" color="muted">{title}</Text>
            <Heading level={4} className="mission-card__compact-title">
              {completedCount} de {tasks.length} concluídas
            </Heading>
          </div>
          {reward != null && (
            <Text variant="label" color="gold">+{reward} XP</Text>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="mission-card aurya-card">
      <Heading level={4} className="mission-card__title">{title}</Heading>

      <ul className="mission-card__list">
        {tasks.map((task) => (
          <li key={task.id} className="mission-card__item">
            <TaskCheckbox completed={task.completed} label={task.label} />
            <Text
              variant="body"
              color={task.completed ? 'muted' : 'primary'}
              className={task.completed ? 'mission-card__task--done' : ''}
            >
              {task.label}
            </Text>
          </li>
        ))}
      </ul>

      {reward != null && (
        <div className="mission-card__reward">
          <Text variant="caption" color="secondary">Recompensa:</Text>
          <Text variant="label" color="gold">+{reward} XP</Text>
        </div>
      )}
    </div>
  )
}
