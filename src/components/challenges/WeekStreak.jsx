import './WeekStreak.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'

export default function WeekStreak({ totalDays, message, weekDays = [] }) {
  return (
    <section className="week-streak aurya-card">
      <Heading level={4} className="week-streak__title">Sequência</Heading>

      <div className="week-streak__days">
        {weekDays.map((day) => (
          <div
            key={day.label}
            className={`week-streak__day week-streak__day--${day.status}`}
          >
            <span className="week-streak__dot" />
            <Text variant="caption" className="week-streak__label">{day.label}</Text>
          </div>
        ))}
      </div>

      <div className="week-streak__total">
        <span className="week-streak__flame" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 22c-4-2-7-5-7-10 0-4 3-6 5-8 1 2 2 3 2 5 0-3 2-5 4-6 2 3 3 5 3 9 0 5-3 8-7 10z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <Text variant="body" color="secondary">
          {message || `${totalDays} dias consecutivos`}
        </Text>
      </div>
    </section>
  )
}
