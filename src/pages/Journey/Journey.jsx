import AppLayout from '../../components/layout/AppLayout'
import PageHeader from '../../components/layout/PageHeader'
import JourneyStepCard from '../../components/cards/JourneyStepCard'
import Text from '../../components/ui/Text'
import { mockJourneySteps } from '../../services/mockData'
import './Journey.css'

export default function Journey() {
  const activeStep = mockJourneySteps.find((s) => s.status === 'active')
  const completedCount = mockJourneySteps.filter((s) => s.status === 'completed').length

  return (
    <AppLayout>
      <PageHeader
        subtitle="Sua evolução"
        title="Jornada"
      />

      <div className="journey motion-stagger">
        <div className="journey__summary">
          <div className="journey__summary-item">
            <Text variant="overline" color="muted">Fase atual</Text>
            <Text variant="label">{activeStep?.phase || '—'}</Text>
          </div>
          <div className="journey__summary-divider" />
          <div className="journey__summary-item">
            <Text variant="overline" color="muted">Etapas concluídas</Text>
            <Text variant="label">{completedCount} de {mockJourneySteps.length}</Text>
          </div>
        </div>

        <div className="journey__timeline motion-stagger-grid">
          {mockJourneySteps.map((step, index) => (
            <JourneyStepCard
              key={step.id}
              step={step}
              isLast={index === mockJourneySteps.length - 1}
            />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
