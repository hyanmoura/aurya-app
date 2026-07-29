import Text from '../ui/Text'
import './PhotoCard.css'

export default function PhotoCard({ dayNumber, thumbnailUrl, onClick, ariaLabel }) {
  return (
    <button
      type="button"
      className="photo-card"
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {dayNumber != null && (
        <Text variant="caption" color="muted" className="photo-card__day">
          Dia {dayNumber}
        </Text>
      )}
      <div className="photo-card__frame">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt=""
            className="photo-card__image"
            loading="lazy"
          />
        ) : (
          <span className="photo-card__placeholder" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="8.5" cy="10" r="1.5" fill="currentColor" />
              <path d="M21 16l-5-5-4 4-2-2-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>
    </button>
  )
}
