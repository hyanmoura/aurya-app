import './ProgressReward.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import Badge from '../ui/Badge'
import useInViewOnce from '../../hooks/useInViewOnce'

function TaskCheck({ completed, label }) {
  return (
    <span className="progress-reward__check" aria-hidden="true">
      {completed ? (
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="10" fill="var(--color-gold-subtle)" stroke="var(--color-gold)" strokeWidth="1.5" />
          <path d="M7 11l2.5 2.5L15 8" stroke="var(--color-gold-dark)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="10" stroke="var(--color-border)" strokeWidth="1.5" />
        </svg>
      )}
      <span className="sr-only">{completed ? 'Concluída' : 'Pendente'}: {label}</span>
    </span>
  )
}

function ProgressBar({ progress }) {
  const [barRef, inView] = useInViewOnce()

  return (
    <div ref={barRef} className="progress-reward__bar">
      <div
        className="progress-reward__bar-fill"
        style={{ width: inView ? `${progress}%` : '0%' }}
      />
    </div>
  )
}

function getWeeklyMotivation(completed, total) {
  const remaining = total - completed
  if (remaining === 0) return 'Sua semana está completa. Que presença.'
  if (remaining === 1) return 'Falta pouco para completar sua semana.'
  if (completed >= 3) return 'Você está construindo uma semana consistente.'
  return 'Pequenos passos, todos os dias.'
}

export default function ProgressReward({
  subtitle,
  title,
  tasks = [],
  progress = 0,
  reward,
  compact = false,
}) {
  const completedCount = tasks.filter((t) => t.completed).length
  const motivation = getWeeklyMotivation(completedCount, tasks.length)

  if (compact) {
    return (
      <section className="progress-reward progress-reward--compact aurya-card">
        {subtitle && (
          <Text variant="overline" color="muted" className="progress-reward__label">
            {subtitle}
          </Text>
        )}
        <Heading level={3} className="progress-reward__title progress-reward__title--compact">
          {title}
        </Heading>
        <div className="progress-reward__progress progress-reward__progress--compact">
          <div className="progress-reward__progress-header">
            <Text variant="caption" color="secondary">
              {completedCount} de {tasks.length} concluídas
            </Text>
            <Badge variant="outline">{progress}%</Badge>
          </div>
          <ProgressBar progress={progress} />
          <Text variant="caption" color="gold" className="progress-reward__motivation">
            {motivation}
          </Text>
        </div>
      </section>
    )
  }

  return (
    <section className="progress-reward aurya-card">
      {subtitle && (
        <Text variant="overline" color="muted" className="progress-reward__label">
          {subtitle}
        </Text>
      )}
      <Heading level={3} className="progress-reward__title">{title}</Heading>

      <ul className="progress-reward__tasks">
        {tasks.map((task) => (
          <li key={task.id} className="progress-reward__task">
            <TaskCheck completed={task.completed} label={task.label} />
            <Text
              variant="body"
              color={task.completed ? 'muted' : 'primary'}
              className={task.completed ? 'progress-reward__task--done' : ''}
            >
              {task.label}
            </Text>
          </li>
        ))}
      </ul>

      <div className="progress-reward__progress">
        <div className="progress-reward__progress-header">
          <Text variant="caption" color="secondary">
            {completedCount} de {tasks.length} concluídas
          </Text>
          <Badge variant="outline">{progress}%</Badge>
        </div>
        <ProgressBar progress={progress} />
      </div>

      {reward && (
        <div className="progress-reward__rewards">
          <Text variant="caption" color="secondary">Recompensa</Text>
          <div className="progress-reward__reward-values">
            <Text variant="label" color="gold">+{reward.xp} XP</Text>
            <span className="progress-reward__divider" />
            <Text variant="label" color="gold">+{reward.points} Pontos Aurya</Text>
          </div>
        </div>
      )}
    </section>
  )
}
