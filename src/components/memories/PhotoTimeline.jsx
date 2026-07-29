import PhotoCard from './PhotoCard'
import './PhotoTimeline.css'

export default function PhotoTimeline({ items, onSelect }) {
  return (
    <ol className="photo-timeline" aria-label="Linha do tempo de memórias">
      {items.map((item, index) => (
        <li key={item.id} className="photo-timeline__item">
          {index < items.length - 1 && (
            <span className="photo-timeline__line" aria-hidden="true" />
          )}
          <PhotoCard
            dayNumber={item.dayNumber}
            thumbnailUrl={item.thumbnailUrl}
            onClick={() => onSelect(item)}
            ariaLabel={`Ver memória do dia ${item.dayNumber ?? item.date}`}
          />
        </li>
      ))}
    </ol>
  )
}
