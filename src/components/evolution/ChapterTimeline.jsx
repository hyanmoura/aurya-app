import Text from '../ui/Text'
import Heading from '../ui/Heading'
import { formatDisplayDate } from '../../utils/dateUtils'
import './ChapterTimeline.css'

const CHAPTER_ICON_MAP = {
  'check-in': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  memory: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.5" cy="10" r="1.5" fill="currentColor" />
      <path d="M21 16l-5-5-4 4-2-2-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  mission: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  calendar: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  streak: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  index: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 20V4M4 20h16M8 16l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  return: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12a8 8 0 0113.5-5.5M20 12a8 8 0 01-13.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 8V4h4M20 16v4h-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export default function ChapterTimeline({ chapters }) {
  if (!chapters?.length) return null

  return (
    <ol className="chapter-timeline" aria-label="Capítulos da sua história">
      {chapters.map((chapter, index) => (
        <li
          key={chapter.id}
          className={`chapter-timeline__item${index === chapters.length - 1 ? ' chapter-timeline__item--last' : ''}`}
        >
          <div className="chapter-timeline__rail">
            <span className="chapter-timeline__icon">
              {CHAPTER_ICON_MAP[chapter.icon] ?? CHAPTER_ICON_MAP.calendar}
            </span>
            {index < chapters.length - 1 && (
              <span className="chapter-timeline__line" aria-hidden="true" />
            )}
          </div>

          <article className="chapter-timeline__content">
            <div className="chapter-timeline__header">
              <Text variant="overline" color="muted">{formatDisplayDate(chapter.date)}</Text>
            </div>
            <Heading level={4}>{chapter.title}</Heading>
            <Text variant="body" color="secondary">{chapter.description}</Text>
          </article>
        </li>
      ))}
    </ol>
  )
}
