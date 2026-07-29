import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import Text from '../ui/Text'
import { ROUTES } from '../../utils/constants'
import './EmptyMemories.css'

export default function EmptyMemories() {
  const navigate = useNavigate()

  return (
    <div className="empty-memories">
      <div className="empty-memories__icon" aria-hidden="true">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="12" width="32" height="24" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="17" cy="21" r="2.5" fill="currentColor" opacity="0.4" />
          <path d="M36 30l-8-8-6 6-4-4-6 6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
        </svg>
      </div>
      <Text variant="body" color="secondary" className="empty-memories__text">
        Sua história também pode ser registrada em imagens.
        Sempre que desejar, adicione uma foto ao finalizar seu check-in.
      </Text>
      <Button
        variant="outline"
        onClick={() => navigate(ROUTES.CHECK_IN)}
      >
        Registrar meu primeiro momento
      </Button>
    </div>
  )
}
