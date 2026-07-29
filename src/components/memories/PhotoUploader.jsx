import { useRef } from 'react'
import Button from '../ui/Button'
import Text from '../ui/Text'
import './PhotoUploader.css'

export default function PhotoUploader({
  previewUrl,
  onSelect,
  onRemove,
  disabled = false,
}) {
  const inputRef = useRef(null)

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    onSelect(file)
    event.target.value = ''
  }

  return (
    <section className="photo-uploader aurya-card" aria-label="Registrar este momento">
      <div className="photo-uploader__copy">
        <Text variant="label">Registrar este momento</Text>
        <Text variant="body" color="secondary">
          Uma foto pode contar uma parte da sua história. Este registro é opcional.
        </Text>
      </div>

      {previewUrl ? (
        <div className="photo-uploader__preview">
          <img
            src={previewUrl}
            alt="Pré-visualização do momento registrado"
            className="photo-uploader__image"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="photo-uploader__remove"
            onClick={onRemove}
            disabled={disabled}
          >
            Remover foto
          </Button>
        </div>
      ) : (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="photo-uploader__input"
            onChange={handleFileChange}
            disabled={disabled}
            aria-hidden="true"
            tabIndex={-1}
          />
          <Button
            type="button"
            variant="outline"
            fullWidth
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
          >
            Adicionar foto
          </Button>
        </>
      )}
    </section>
  )
}
