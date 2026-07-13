import './PointsBalance.css'
import Text from '../ui/Text'

export default function PointsBalance({ balance }) {
  return (
    <div className="points-balance">
      <span className="points-balance__value">{balance}</span>
      <Text variant="overline" color="muted" className="points-balance__label">
        Pontos Aurya
      </Text>
      <Text variant="caption" color="secondary" className="points-balance__hint">
        Saldo disponível para resgate
      </Text>
    </div>
  )
}
