import { Link } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import {
  ClubHero,
  DualProgressCard,
  EarnPointsCard,
  RewardCard,
  PointsHistoryItem,
} from '../../components/club'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import {
  mockClubUser,
  mockClubHero,
  mockEarnRules,
  mockPartnerRewards,
  mockFeaturedRewards,
  mockPointsHistory,
} from '../../services/mockClubData'
import { ROUTES } from '../../utils/constants'
import './Club.css'

export default function Club() {
  const { pointsBalance, level } = mockClubUser
  const recentHistory = mockPointsHistory.slice(0, 4)

  return (
    <AppLayout>
      <div className="club">
        <section className="club__section">
          <ClubHero
            title={mockClubHero.title}
            subtitle={mockClubHero.subtitle}
            memberLabel={mockClubHero.memberLabel}
            pointsBalance={pointsBalance}
          />
        </section>

        <section className="club__section">
          <DualProgressCard level={level} pointsBalance={pointsBalance} />
        </section>

        <section className="club__section">
          <div className="club__earn aurya-card">
            <Heading level={4} className="club__earn-title">Como ganhar</Heading>
            <div className="club__earn-list">
              {mockEarnRules.map((rule) => (
                <EarnPointsCard key={rule.id} {...rule} />
              ))}
            </div>
            <Link to={ROUTES.CHALLENGES} className="club__earn-link">
              Ir para Desafios
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </section>

        <section className="club__section">
          <Text variant="overline" color="gold" className="club__label club__label--partner">
            Parceiros Aurya
          </Text>
          <Text variant="caption" color="secondary" className="club__partner-desc">
            Experiências curadas com marcas selecionadas
          </Text>
          <div className="club__rewards-grid">
            {mockPartnerRewards.map((reward) => (
              <RewardCard key={reward.id} {...reward} highlighted />
            ))}
          </div>
        </section>

        <section className="club__section">
          <Text variant="overline" color="muted" className="club__label">
            Recompensas em destaque
          </Text>
          <div className="club__rewards-grid">
            {mockFeaturedRewards.map((reward) => (
              <RewardCard key={reward.id} {...reward} />
            ))}
          </div>
        </section>

        <section className="club__section club__section--last">
          <div className="club__history aurya-card">
            <Heading level={4} className="club__history-title">Histórico recente</Heading>
            <div className="club__history-list">
              {recentHistory.map((item) => (
                <PointsHistoryItem key={item.id} {...item} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  )
}
