import { Link } from 'react-router-dom'
import './MissionCard.css'
import '../ui/Button.css'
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

function getHookMessage(remaining) {
  if (remaining === 0) return 'Sua evolução de hoje está completa.'
  if (remaining === 1) return 'Falta apenas um passo para concluir seu dia.'
  return `Faltam ${remaining} passos para concluir seu dia.`
}

function getNextAction(nextTask, allComplete) {
  if (allComplete) return 'Volte amanhã para novas missões.'
  if (nextTask) return `Próximo passo: ${nextTask.label}`
  return 'Revise suas conquistas de hoje.'
}

export default function MissionCard({
  title = 'Missão do Dia',
  tasks = [],
  reward,
  compact = false,
  primary = false,
  ctaTo,
  ctaLabel = 'Continuar minha evolução',
}) {
  const completedCount = tasks.filter((t) => t.completed).length
  const remaining = tasks.length - completedCount
  const nextTask = tasks.find((task) => !task.completed)
  const allComplete = remaining === 0 && tasks.length > 0

  if (primary) {
    return (
      <article className="mission-card mission-card--primary aurya-card">
        <Text variant="overline" color="muted">{title}</Text>

        <Heading level={3} className="mission-card__primary-progress">
          {completedCount} de {tasks.length} concluídas
        </Heading>

        {reward != null && !allComplete && (
          <Text variant="label" color="gold" className="mission-card__reward-badge">
            +{reward} XP
          </Text>
        )}

        <Text variant="caption" color="gold" className="mission-card__hook">
          {getHookMessage(remaining)}
        </Text>

        <Text variant="body" color="secondary" className="mission-card__next">
          {getNextAction(nextTask, allComplete)}
        </Text>

        {ctaTo && (
          <Link to={ctaTo} className="mission-card__cta btn btn--primary btn--md btn--full">
            {allComplete ? 'Ver desafios' : ctaLabel}
          </Link>
        )}
      </article>
    )
  }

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
