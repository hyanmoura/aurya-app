/**
 * Provisional Aurya Index calculations for onboarding and daily check-ins.
 * Not a medical instrument — will be replaced by the Aurya Scoring System.
 */

export const INDEX_MIN = 20
export const INDEX_MAX = 100

const INDEX_MESSAGES = [
  { min: 20, max: 39, message: 'Este é um bom momento para começar a cuidar de você com mais presença.' },
  { min: 40, max: 59, message: 'Você já possui uma base. Pequenas escolhas podem criar uma grande evolução.' },
  { min: 60, max: 79, message: 'Seu cuidado já está acontecendo. A Aurya ajudará você a construir mais constância.' },
  { min: 80, max: 100, message: 'Você começa esta jornada com uma base forte. Agora vamos transformar cuidado em evolução.' },
]

const ONBOARDING_ASSESSMENT_KEYS = ['sleep', 'hydration', 'movement', 'skincare', 'confidence']
export const CHECK_IN_KEYS = ['sleep', 'hydration', 'energy', 'selfCare', 'confidence']

export function clampIndex(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return INDEX_MIN
  return Math.min(INDEX_MAX, Math.max(INDEX_MIN, Math.round(value)))
}

function averageToIndex(values) {
  if (values.length === 0) return null
  const average = values.reduce((sum, value) => sum + value, 0) / values.length
  return clampIndex(Math.round((average / 5) * 100))
}

export function calculateAuryaIndex(selfAssessment) {
  const values = ONBOARDING_ASSESSMENT_KEYS.map((key) => selfAssessment[key]).filter(
    (value) => typeof value === 'number' && value >= 1 && value <= 5,
  )

  if (values.length !== ONBOARDING_ASSESSMENT_KEYS.length) return null

  return averageToIndex(values)
}

/**
 * Daily check-in index from five 1–5 answers.
 * Provisional formula — not a medical instrument.
 */
export function calculateDailyIndex(answers) {
  const values = CHECK_IN_KEYS.map((key) => answers[key]).filter(
    (value) => typeof value === 'number' && value >= 1 && value <= 5,
  )

  if (values.length !== CHECK_IN_KEYS.length) return null

  return averageToIndex(values)
}

/**
 * Gradual index update: 70% current + 30% daily.
 * Provisional formula — will be revised in the Aurya Scoring System.
 */
export function calculateUpdatedAuryaIndex(currentIndex, dailyIndex) {
  const current = clampIndex(currentIndex ?? INDEX_MIN)
  const daily = clampIndex(dailyIndex ?? INDEX_MIN)
  return clampIndex(Math.round(current * 0.7 + daily * 0.3))
}

export function getIndexMessage(index) {
  if (index == null) return 'Sua evolução começa com a primeira escolha.'

  const range = INDEX_MESSAGES.find(
    (item) => index >= item.min && index <= item.max,
  )

  return range?.message ?? INDEX_MESSAGES[1].message
}

export function isAssessmentComplete(selfAssessment) {
  return ONBOARDING_ASSESSMENT_KEYS.every(
    (key) => typeof selfAssessment[key] === 'number' && selfAssessment[key] >= 1,
  )
}

export function isCheckInComplete(answers) {
  return CHECK_IN_KEYS.every(
    (key) => typeof answers[key] === 'number' && answers[key] >= 1,
  )
}

export function getCheckInResultMessage(previousIndex, resultingIndex) {
  const diff = resultingIndex - previousIndex
  if (diff > 0) return 'Seu cuidado de hoje fortaleceu sua evolução.'
  if (diff === 0) return 'Constância também é evolução.'
  return 'Alguns dias pedem mais atenção. A Aurya está aqui para acompanhar você.'
}

export function getIndexDeltaLabel(checkIn) {
  if (!checkIn) return null

  const diff = checkIn.resultingIndex - checkIn.previousIndex
  if (diff === 0) return 'Sem alteração hoje'
  if (diff > 0) return `+${diff} desde ontem`
  return `${diff} desde ontem`
}

export { ONBOARDING_ASSESSMENT_KEYS as ASSESSMENT_KEYS }
