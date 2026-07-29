import { useEffect, useState } from 'react'
import Text from '../ui/Text'
import { loadMemoryFullImage } from '../../services/memoryService'
import { revokePhotoObjectUrl } from '../../services/memoryPhotoStorage'
import { formatMemoryDateLabel } from '../../utils/memoryUtils'
import './PhotoViewer.css'

export default function PhotoViewer({ memory, onClose }) {
  const [imageUrl, setImageUrl] = useState(null)

  useEffect(() => {
    if (!memory) return undefined

    let cancelled = false
    let objectUrl = null

    async function loadImage() {
      objectUrl = await loadMemoryFullImage(memory.image)
      if (!cancelled && objectUrl) {
        setImageUrl(objectUrl)
      }
    }

    loadImage()

    return () => {
      cancelled = true
      if (objectUrl) revokePhotoObjectUrl(objectUrl)
    }
  }, [memory])

  useEffect(() => {
    if (!memory) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [memory, onClose])

  if (!memory) return null

  const dateLabel = formatMemoryDateLabel(memory.date)

  return (
    <div
      className="photo-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Memória de ${dateLabel}`}
    >
      <button
        type="button"
        className="photo-viewer__backdrop"
        onClick={onClose}
        aria-label="Fechar visualização"
      />
      <div className="photo-viewer__panel">
        <button
          type="button"
          className="photo-viewer__close"
          onClick={onClose}
          aria-label="Fechar"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className="photo-viewer__image-wrap">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`Momento registrado em ${dateLabel}`}
              className="photo-viewer__image"
            />
          ) : (
            <div className="photo-viewer__loading" aria-live="polite">
              <Text variant="caption" color="muted">Carregando…</Text>
            </div>
          )}
        </div>

        <div className="photo-viewer__meta">
          <Text variant="overline" color="muted">{dateLabel}</Text>
          <dl className="photo-viewer__details">
            <div className="photo-viewer__detail">
              <dt>Índice Aurya</dt>
              <dd>{memory.auryaIndex ?? '—'}</dd>
            </div>
            <div className="photo-viewer__detail">
              <dt>Sequência</dt>
              <dd>{memory.streak} {memory.streak === 1 ? 'dia' : 'dias'}</dd>
            </div>
            <div className="photo-viewer__detail">
              <dt>Missões concluídas</dt>
              <dd>{memory.missionCount}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
