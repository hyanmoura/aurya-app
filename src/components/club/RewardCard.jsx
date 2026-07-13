import './RewardCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import Badge from '../ui/Badge'

const STATUS_CONFIG = {
  available: { label: 'Disponível', variant: 'default' },
  almost: { label: 'Quase lá', variant: 'outline' },
  locked: { label: 'Nível Lúmen', variant: 'outline' },
  redeemed: { label: 'Resgatado', variant: 'success' },
}

const CATEGORY_LABELS = {
  partners: 'Parceiro',
  experiences: 'Experiência',
  skincare: 'Skincare',
  credits: 'Crédito',
  gifts: 'Gift Card',
}

export default function RewardCard({
  title,
  description,
  category,
  partner,
  pointsCost,
  status = 'available',
  pointsNeeded,
  lockReason,
  highlighted = false,
}) {
  const statusInfo = STATUS_CONFIG[status] || STATUS_CONFIG.available
  const isLocked = status === 'locked'
  const isRedeemed = status === 'redeemed'
  const isAlmost = status === 'almost'

  return (
    <article
      className={`reward-card aurya-card${highlighted ? ' reward-card--partner' : ''}${isLocked || isRedeemed ? ' reward-card--muted' : ''}`}
    >
      <div className="reward-card__header">
        <div className="reward-card__labels">
          {category === 'partners' && (
            <Text variant="overline" color="gold" className="reward-card__partner-tag">
              Parceiro Aurya
            </Text>
          )}
          <Text variant="overline" color="muted">
            {CATEGORY_LABELS[category] || category}
          </Text>
        </div>
        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
      </div>

      <Heading level={4} className="reward-card__title">{title}</Heading>

      {partner && (
        <Text variant="caption" color="gold" className="reward-card__partner">
          {partner}
        </Text>
      )}

      <Text variant="caption" color="secondary">{description}</Text>

      {isAlmost && pointsNeeded != null && (
        <div className="reward-card__almost">
          <div className="reward-card__almost-bar">
            <div
              className="reward-card__almost-fill"
              style={{ width: `${Math.max(10, 100 - (pointsNeeded / pointsCost) * 100)}%` }}
            />
          </div>
          <Text variant="caption" color="gold">Faltam {pointsNeeded} pontos</Text>
        </div>
      )}

      {isLocked && lockReason === 'level' && (
        <Text variant="caption" color="muted" className="reward-card__lock">
          Disponível no nível Lúmen
        </Text>
      )}

      <div className="reward-card__footer">
        <Text variant="label" color={isRedeemed ? 'muted' : 'gold'}>
          {pointsCost} Pontos
        </Text>
        {!isRedeemed && !isLocked && (
          <span className="reward-card__action">
            {isAlmost ? 'Ver detalhes' : 'Resgatar'}
          </span>
        )}
      </div>
    </article>
  )
}
