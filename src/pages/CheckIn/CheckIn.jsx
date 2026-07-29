import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Text from '../../components/ui/Text'
import Heading from '../../components/ui/Heading'
import { PhotoUploader } from '../../components/memories'
import useUserProfile from '../../hooks/useUserProfile'
import useProgress from '../../hooks/useProgress'
import {
  CHECK_IN_QUESTIONS,
  CHECK_IN_SCALE_LABELS,
} from '../../services/checkInData'
import {
  getCheckInResultMessage,
  isCheckInComplete,
} from '../../utils/auryaIndex'
import { ROUTES } from '../../utils/constants'
import './CheckIn.css'

const EMPTY_ANSWERS = {
  sleep: null,
  hydration: null,
  energy: null,
  selfCare: null,
  confidence: null,
}

export default function CheckIn() {
  const navigate = useNavigate()
  const {
    profile,
    hasCompletedTodayCheckIn,
    completeDailyCheckIn,
    attachCheckInPhoto,
  } = useUserProfile()
  const { recordCheckInActivity, recordStreakMilestones, completedTodayCount } = useProgress()

  const alreadyCompleted = hasCompletedTodayCheckIn()
  const [answers, setAnswers] = useState(EMPTY_ANSWERS)
  const [result, setResult] = useState(null)
  const [photoFile, setPhotoFile] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const photoPreviewUrl = useMemo(() => {
    if (!photoFile) return null
    return URL.createObjectURL(photoFile)
  }, [photoFile])

  useEffect(() => () => {
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
  }, [photoPreviewUrl])

  const canSubmit = useMemo(() => isCheckInComplete(answers), [answers])

  const handlePhotoSelect = (file) => {
    setPhotoFile(file)
  }

  const handlePhotoRemove = () => {
    setPhotoFile(null)
  }

  const handleAnswer = (key, value) => {
    setAnswers((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = async () => {
    if (!canSubmit || alreadyCompleted || isSubmitting) return

    setIsSubmitting(true)

    try {
      const payload = completeDailyCheckIn(answers)
      if (!payload) return

      if (photoFile) {
        await attachCheckInPhoto(payload.checkIn.id, photoFile, {
          auryaIndex: payload.checkIn.resultingIndex,
          streak: payload.streakResult.streak.currentStreak,
          missionCount: completedTodayCount,
        })
      }

      recordCheckInActivity(payload.checkIn)
      recordStreakMilestones(payload.streakResult.newMilestones)
      setResult(payload.checkIn)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (alreadyCompleted && !result) {
    return (
      <div className="check-in page page--centered">
        <section className="check-in__panel check-in__panel--done">
          <Heading level={2}>Seu check-in de hoje já foi feito.</Heading>
          <Text color="secondary">
            Volte amanhã para continuar acompanhando sua evolução.
          </Text>
          {profile.auryaIndex != null && (
            <Text variant="caption" color="muted" className="check-in__current-index">
              Índice Aurya atual · {profile.auryaIndex}
            </Text>
          )}
          <Button fullWidth size="lg" onClick={() => navigate(ROUTES.HOME)}>
            Voltar para a Home
          </Button>
        </section>
      </div>
    )
  }

  if (result) {
    return (
      <div className="check-in page">
        <section
          className="check-in__panel check-in__panel--result"
          aria-live="polite"
        >
          <Text variant="overline" color="muted">Seu momento de hoje</Text>
          <p className="check-in__index">{result.dailyIndex}</p>

          <Text variant="overline" color="muted" className="check-in__result-divider">
            Seu Índice Aurya agora é
          </Text>
          <p className="check-in__index check-in__index--result">{result.resultingIndex}</p>

          <Text className="check-in__result-message">
            {getCheckInResultMessage(result.previousIndex, result.resultingIndex)}
          </Text>

          <Button
            fullWidth
            size="lg"
            className="check-in__cta"
            onClick={() => navigate(ROUTES.HOME)}
          >
            Continuar minha jornada
          </Button>
        </section>
      </div>
    )
  }

  return (
    <div className="check-in page">
      <div className="check-in__inner">
        <button
          type="button"
          className="check-in__back"
          onClick={() => navigate(ROUTES.HOME)}
          aria-label="Voltar para a Home"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Voltar
        </button>

        <header className="check-in__header">
          <Heading level={2}>Como você está hoje?</Heading>
          <Text color="secondary">
            Reserve um minuto para você. Cinco reflexões rápidas, sem pressa.
          </Text>
        </header>

        <div className="check-in__questions">
          {CHECK_IN_QUESTIONS.map((item) => (
            <fieldset key={item.key} className="check-in__fieldset">
              <legend className="check-in__legend">{item.question}</legend>
              <div className="check-in__scale" role="group" aria-label={item.question}>
                {[1, 2, 3, 4, 5].map((value) => {
                  const selected = answers[item.key] === value
                  return (
                    <button
                      key={value}
                      type="button"
                      className={`aurya-selectable aurya-selectable--scale${selected ? ' aurya-selectable--selected' : ''}`}
                      aria-pressed={selected}
                      aria-label={`${value} — ${CHECK_IN_SCALE_LABELS[value] ?? value}`}
                      onClick={() => handleAnswer(item.key, value)}
                    >
                      {value}
                    </button>
                  )
                })}
              </div>
              <div className="check-in__scale-labels" aria-hidden="true">
                <span>{CHECK_IN_SCALE_LABELS[1]}</span>
                <span>{CHECK_IN_SCALE_LABELS[3]}</span>
                <span>{CHECK_IN_SCALE_LABELS[5]}</span>
              </div>
            </fieldset>
          ))}
        </div>

        <PhotoUploader
          previewUrl={photoPreviewUrl}
          onSelect={handlePhotoSelect}
          onRemove={handlePhotoRemove}
          disabled={isSubmitting}
        />

        <Button
          fullWidth
          size="lg"
          className="check-in__cta"
          disabled={!canSubmit || isSubmitting}
          onClick={handleSubmit}
        >
          {isSubmitting ? 'Salvando…' : 'Concluir meu momento'}
        </Button>
      </div>
    </div>
  )
}
