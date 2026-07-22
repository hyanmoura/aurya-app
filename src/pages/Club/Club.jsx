import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import {
  ClubHero,
  RewardCard,
} from '../../components/club'
import Text from '../../components/ui/Text'
import useProgress from '../../hooks/useProgress'
import {
  mockClubHero,
  mockPartnerRewards,
  mockFeaturedRewards,
} from '../../services/mockClubData'
import { ROUTES } from '../../utils/constants'
import './Club.css'

export default function Club() {
  const { auryaPoints } = useProgress()
  const featuredPartner = mockPartnerRewards[0]
  const featuredRewards = mockFeaturedRewards.slice(0, 2)

  return (
    <AppLayout>
      <div className="club motion-stagger">
        <section className="club__section">
          <ClubHero
            title={mockClubHero.title}
            memberLabel={mockClubHero.memberLabel}
            pointsBalance={auryaPoints}
            compact
          />
        </section>

        {featuredPartner && (
          <section className="club__section">
            <Text variant="overline" color="gold" className="club__label">
              Parceiro Aurya
            </Text>
            <RewardCard {...featuredPartner} highlighted />
          </section>
        )}

        <section className="club__section club__section--last">
          <Text variant="overline" color="muted" className="club__label">
            Para resgatar
          </Text>
          <div className="club__rewards-grid motion-stagger-grid">
            {featuredRewards.map((reward) => (
              <RewardCard key={reward.id} {...reward} />
            ))}
          </div>
        </section>

        <footer className="club__footer">
          <Link to={ROUTES.CHALLENGES} className="club__secondary-link">
            Ganhe pontos evoluindo nos Desafios
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </footer>
      </div>
    </AppLayout>
  )
}
