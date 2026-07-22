import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import useUserProfile from '../../hooks/useUserProfile'
import {
  EVOLUTION_AREA_OPTIONS,
  SCALE_LABELS,
  SELF_ASSESSMENT_QUESTIONS,
} from '../../services/onboardingData'
import { normalizeProfileName } from '../../services/profileStorage'
import { calculateAuryaIndex, getIndexMessage, isAssessmentComplete } from '../../utils/auryaIndex'
import { ROUTES } from '../../utils/constants'
import './Onboarding.css'

const STEPS = {
  WELCOME: 0,
  NAME: 1,
  AREAS: 2,
  ASSESSMENT: 3,
  RESULT: 4,
}

function OnboardingProgress({ current }) {
  if (current < 1 || current > 4) return null

  return (
    <p className="onboarding__progress" aria-live="polite">
      {current} de 4
    </p>
  )
}

export default function Onboarding() {
  const navigate = useNavigate()
  const {
    profile,
    setName,
    toggleEvolutionArea,
    setAssessmentValue,
    completeOnboarding,
  } = useUserProfile()

  const [step, setStep] = useState(STEPS.WELCOME)
  const [nameInput, setNameInput] = useState(profile.name)

  const trimmedName = normalizeProfileName(nameInput)
  const previewIndex = useMemo(
    () => calculateAuryaIndex(profile.selfAssessment),
    [profile.selfAssessment],
  )

  const canAdvanceFromName = trimmedName.length > 0
  const canAdvanceFromAreas = profile.evolutionAreas.length > 0
  const canAdvanceFromAssessment = isAssessmentComplete(profile.selfAssessment)

  const handleNameNext = () => {
    if (!canAdvanceFromName) return
    setName(trimmedName)
    setStep(STEPS.AREAS)
  }

  const handleFinish = () => {
    completeOnboarding()
    navigate(ROUTES.HOME, { replace: true })
  }

  const handleBack = () => {
    if (step > STEPS.WELCOME) {
      setStep(step - 1)
    }
  }

  return (
    <div className="onboarding page">
      <div className="onboarding__inner">
        {step > STEPS.WELCOME && step < STEPS.RESULT && (
          <button
            type="button"
            className="onboarding__back"
            onClick={handleBack}
            aria-label="Voltar para etapa anterior"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Voltar
          </button>
        )}

        <OnboardingProgress current={step} />

        {step === STEPS.WELCOME && (
          <section className="onboarding__step onboarding__step--welcome">
            <Heading level={1} className="onboarding__title">
              Bem-vindo à Aurya.
            </Heading>
            <Text className="onboarding__lead">
              Uma jornada de cuidado, evolução e presença começa agora.
            </Text>
            <Text color="secondary" className="onboarding__support">
              Vamos conhecer um pouco sobre você para criar sua primeira experiência.
            </Text>
            <Button
              fullWidth
              size="lg"
              className="onboarding__cta"
              onClick={() => setStep(STEPS.NAME)}
            >
              Começar minha jornada
            </Button>
          </section>
        )}

        {step === STEPS.NAME && (
          <section className="onboarding__step">
            <Heading level={2} className="onboarding__question">
              Como podemos chamar você?
            </Heading>
            <Text color="secondary" className="onboarding__support">
              Queremos tornar cada experiência mais pessoal.
            </Text>
            <Input
              label="Seu nome"
              placeholder="Digite seu nome"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              autoComplete="given-name"
              autoFocus
            />
            <Button
              fullWidth
              size="lg"
              className="onboarding__cta"
              disabled={!canAdvanceFromName}
              onClick={handleNameNext}
            >
              Continuar
            </Button>
          </section>
        )}

        {step === STEPS.AREAS && (
          <section className="onboarding__step">
            <Heading level={2} className="onboarding__question">
              O que você deseja transformar neste momento?
            </Heading>
            <Text color="secondary" className="onboarding__support">
              Selecione uma ou mais áreas.
            </Text>
            <div className="onboarding__areas" role="group" aria-label="Áreas de evolução">
              {EVOLUTION_AREA_OPTIONS.map((area) => {
                const selected = profile.evolutionAreas.includes(area.id)
                return (
                  <button
                    key={area.id}
                    type="button"
                    className={`aurya-selectable aurya-selectable--area${selected ? ' aurya-selectable--selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => toggleEvolutionArea(area.id)}
                  >
                    {area.label}
                  </button>
                )
              })}
            </div>
            <Button
              fullWidth
              size="lg"
              className="onboarding__cta"
              disabled={!canAdvanceFromAreas}
              onClick={() => setStep(STEPS.ASSESSMENT)}
            >
              Continuar
            </Button>
          </section>
        )}

        {step === STEPS.ASSESSMENT && (
          <section className="onboarding__step onboarding__step--assessment">
            <Heading level={2} className="onboarding__question">
              Como você se sente hoje?
            </Heading>
            <Text color="secondary" className="onboarding__support">
              Cinco reflexões rápidas para criar seu primeiro Índice Aurya.
            </Text>
            <div className="onboarding__questions">
              {SELF_ASSESSMENT_QUESTIONS.map((item) => (
                <fieldset key={item.key} className="onboarding__fieldset">
                  <legend className="onboarding__legend">{item.question}</legend>
                  <div
                    className="onboarding__scale"
                    role="group"
                    aria-label={item.question}
                  >
                    {[1, 2, 3, 4, 5].map((value) => {
                      const selected = profile.selfAssessment[item.key] === value
                      return (
                        <button
                          key={value}
                          type="button"
                          className={`aurya-selectable aurya-selectable--scale${selected ? ' aurya-selectable--selected' : ''}`}
                          aria-pressed={selected}
                          aria-label={`${value} — ${SCALE_LABELS[value] ?? value}`}
                          onClick={() => setAssessmentValue(item.key, value)}
                        >
                          {value}
                        </button>
                      )
                    })}
                  </div>
                  <div className="onboarding__scale-labels" aria-hidden="true">
                    <span>{SCALE_LABELS[1]}</span>
                    <span>{SCALE_LABELS[3]}</span>
                    <span>{SCALE_LABELS[5]}</span>
                  </div>
                </fieldset>
              ))}
            </div>
            <Button
              fullWidth
              size="lg"
              className="onboarding__cta"
              disabled={!canAdvanceFromAssessment}
              onClick={() => setStep(STEPS.RESULT)}
            >
              Ver meu índice
            </Button>
          </section>
        )}

        {step === STEPS.RESULT && previewIndex != null && (
          <section className="onboarding__step onboarding__step--result">
            <Text className="onboarding__emotional">
              Toda grande transformação começa com um primeiro passo.
            </Text>
            <p className="onboarding__index" aria-live="polite">
              {previewIndex}
            </p>
            <Text variant="overline" color="muted" className="onboarding__result-label">
              Seu primeiro Índice Aurya
            </Text>
            <Text className="onboarding__index-message">
              {getIndexMessage(previewIndex)}
            </Text>
            <Text color="secondary" className="onboarding__index-note">
              Este índice representa como você percebe seu momento atual. Ele poderá evoluir junto com seus hábitos e experiências.
            </Text>
            <div className="onboarding__result-actions">
              <button
                type="button"
                className="onboarding__back onboarding__back--inline"
                onClick={() => setStep(STEPS.ASSESSMENT)}
              >
                Ajustar respostas
              </button>
              <Button
                fullWidth
                size="lg"
                className="onboarding__cta"
                onClick={handleFinish}
              >
                Entrar na Aurya
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
