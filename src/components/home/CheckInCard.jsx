import { memo } from 'react'
import { Link } from 'react-router-dom'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import { getIndexDeltaLabel } from '../../utils/auryaIndex'
import { ROUTES } from '../../utils/constants'
import './CheckInCard.css'

function CheckInCard({
  completed,
  auryaIndex,
  latestCheckIn,
}) {
  const deltaLabel = completed ? getIndexDeltaLabel(latestCheckIn) : null

  return (
    <article className="check-in-card aurya-card">
      {completed ? (
        <>
          <Text variant="overline" color="muted">Momento registrado</Text>
          <Heading level={4} className="check-in-card__title">
            Seu dia já foi acolhido.
          </Heading>
          {auryaIndex != null && (
            <div className="check-in-card__stats">
              <Text variant="caption" color="secondary">
                Índice Aurya · {auryaIndex}
              </Text>
              {deltaLabel && (
                <Text variant="caption" color="muted" className="check-in-card__delta">
                  {deltaLabel}
                </Text>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          <Text variant="overline" color="muted">Seu momento</Text>
          <Heading level={4} className="check-in-card__title">
            Como você está hoje?
          </Heading>
          <Text variant="body" color="secondary" className="check-in-card__text">
            Reserve um minuto para você e acompanhe sua evolução.
          </Text>
          <Link to={ROUTES.CHECK_IN} className="check-in-card__cta btn btn--outline btn--sm">
            Reservar um minuto
          </Link>
        </>
      )}
    </article>
  )
}

export default memo(CheckInCard)
