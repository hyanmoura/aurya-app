import AppLayout from '../../components/layout/AppLayout'
import {
  ChapterTimeline,
  EvolutionHighlight,
  EvolutionSummary,
  TimeMemoryCard,
  WeeklyThought,
} from '../../components/evolution'
import {
  EmptyMemories,
  PhotoTimeline,
  PhotoViewer,
} from '../../components/memories'
import Heading from '../../components/ui/Heading'
import Text from '../../components/ui/Text'
import useMemories from '../../hooks/useMemories'
import useProgress from '../../hooks/useProgress'
import useTransformationNarrative from '../../hooks/useTransformationNarrative'
import useUserProfile from '../../hooks/useUserProfile'
import { resolveJourneyStartDate } from '../../services/transformationNarrativeService'
import { getLocalDateString } from '../../utils/dateUtils'
import './Evolution.css'

function resolveOriginDate(profile, streak) {
  return resolveJourneyStartDate(profile, streak) ?? getLocalDateString()
}

export default function Evolution() {
  const { profile, streak } = useUserProfile()
  const { activityHistory } = useProgress()
  const originDate = resolveOriginDate(profile, streak)
  const narrative = useTransformationNarrative(profile, streak, activityHistory)
  const {
    timelineItems,
    hasMemories,
    selectedMemory,
    setSelectedMemory,
  } = useMemories(profile, originDate)

  return (
    <AppLayout>
      <div className="evolution motion-stagger">
        <header className="evolution__hero">
          <Heading level={2}>Minha Evolução</Heading>
          <Text variant="body" color="secondary" className="evolution__subtitle">
            Um registro íntimo da sua jornada — momento a momento.
          </Text>
        </header>

        <div className="evolution__body">
          <EvolutionSummary summary={narrative.summary} />

          {narrative.highlight && (
            <EvolutionHighlight highlight={narrative.highlight} />
          )}

          <WeeklyThought thought={narrative.weeklyThought} />

          {narrative.timeMemories.map((memory) => (
            <TimeMemoryCard key={memory.id} memory={memory} />
          ))}

          {narrative.chapters.length > 0 && (
            <section className="evolution__chapters aurya-card" aria-labelledby="chapters-heading">
              <div className="evolution__section-header">
                <Heading level={4} id="chapters-heading">Capítulos da sua história</Heading>
                <Text variant="caption" color="muted">
                  Momentos que marcaram sua transformação.
                </Text>
              </div>
              <ChapterTimeline chapters={narrative.chapters} />
            </section>
          )}

          <section className="evolution__memories aurya-card" aria-labelledby="memories-heading">
            <div className="evolution__section-header">
              <Heading level={4} id="memories-heading">Memórias</Heading>
              <Text variant="caption" color="muted">
                Seu diário visual, vinculado aos seus check-ins.
              </Text>
            </div>

            {hasMemories ? (
              <PhotoTimeline
                items={timelineItems}
                onSelect={setSelectedMemory}
              />
            ) : (
              <EmptyMemories />
            )}
          </section>
        </div>
      </div>

      <PhotoViewer
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </AppLayout>
  )
}
