import { getLocalDateString } from '../utils/dateUtils'
import { normalizeCheckInPhoto, normalizeMemories } from '../utils/memoryUtils'
import {
  createEmptyStreakState,
  extractStreakFromProfile,
  reconcileStreakOnLoad,
} from './streakService'

export const PROFILE_STORAGE_KEY = 'aurya_profile_v1'

export const EMPTY_SELF_ASSESSMENT = {
  sleep: null,
  hydration: null,
  movement: null,
  skincare: null,
  confidence: null,
}

export function createEmptyProfile() {
  return {
    name: '',
    evolutionAreas: [],
    selfAssessment: { ...EMPTY_SELF_ASSESSMENT },
    auryaIndex: null,
    onboardingCompleted: false,
    createdAt: null,
    updatedAt: null,
    lastCheckInDate: null,
    dailyCheckIns: [],
    memories: [],
    auryaIndexHistory: [],
    ...createEmptyStreakState(),
  }
}

export function normalizeProfileName(name) {
  return name.trim().replace(/\s+/g, ' ')
}

function normalizeCheckInAnswers(raw) {
  if (!raw || typeof raw !== 'object') return null

  const answers = {}
  const keys = ['sleep', 'hydration', 'energy', 'selfCare', 'confidence']
  let validCount = 0

  keys.forEach((key) => {
    const value = raw[key]
    if (typeof value === 'number' && value >= 1 && value <= 5) {
      answers[key] = value
      validCount += 1
    }
  })

  return validCount === keys.length ? answers : null
}

function normalizeDailyCheckIns(raw) {
  if (!Array.isArray(raw)) return []

  return raw
    .filter((item) => item && typeof item === 'object' && typeof item.date === 'string')
    .map((item) => {
      const answers = normalizeCheckInAnswers(item.answers)
      if (!answers) return null

      const photo = normalizeCheckInPhoto(item.photo)

      return {
        id: typeof item.id === 'string' ? item.id : `checkin-${item.date}`,
        date: item.date,
        answers,
        dailyIndex: typeof item.dailyIndex === 'number' ? item.dailyIndex : null,
        previousIndex: typeof item.previousIndex === 'number' ? item.previousIndex : null,
        resultingIndex: typeof item.resultingIndex === 'number' ? item.resultingIndex : null,
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
        photo,
      }
    })
    .filter(Boolean)
}

function normalizeIndexHistory(raw) {
  if (!Array.isArray(raw)) return []

  return raw
    .filter((item) => item && typeof item === 'object' && typeof item.date === 'string')
    .map((item) => ({
      date: item.date,
      value: typeof item.value === 'number' ? item.value : null,
      source: typeof item.source === 'string' ? item.source : 'unknown',
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    }))
    .filter((item) => item.value != null)
}

function backfillOnboardingHistory(profile) {
  if (!profile.onboardingCompleted || profile.auryaIndex == null) return profile.auryaIndexHistory
  if (profile.auryaIndexHistory.length > 0) return profile.auryaIndexHistory

  const date = profile.createdAt
    ? getLocalDateString(new Date(profile.createdAt))
    : getLocalDateString()

  const hasOnboardingEntry = profile.auryaIndexHistory.some(
    (entry) => entry.source === 'onboarding',
  )

  if (hasOnboardingEntry) return profile.auryaIndexHistory

  return [{
    date,
    value: profile.auryaIndex,
    source: 'onboarding',
    createdAt: profile.createdAt ?? new Date().toISOString(),
  }]
}

export function loadStoredProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null

    const selfAssessment = { ...EMPTY_SELF_ASSESSMENT }
    if (parsed.selfAssessment && typeof parsed.selfAssessment === 'object') {
      Object.keys(EMPTY_SELF_ASSESSMENT).forEach((key) => {
        const value = parsed.selfAssessment[key]
        selfAssessment[key] = typeof value === 'number' ? value : null
      })
    }

    const profile = {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      evolutionAreas: Array.isArray(parsed.evolutionAreas)
        ? parsed.evolutionAreas.filter((item) => typeof item === 'string')
        : [],
      selfAssessment,
      auryaIndex: typeof parsed.auryaIndex === 'number' ? parsed.auryaIndex : null,
      onboardingCompleted: Boolean(parsed.onboardingCompleted),
      createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : null,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      lastCheckInDate: typeof parsed.lastCheckInDate === 'string' ? parsed.lastCheckInDate : null,
      dailyCheckIns: normalizeDailyCheckIns(parsed.dailyCheckIns),
      memories: normalizeMemories(parsed.memories),
      auryaIndexHistory: normalizeIndexHistory(parsed.auryaIndexHistory),
      ...reconcileStreakOnLoad(extractStreakFromProfile(parsed)),
    }

    profile.auryaIndexHistory = backfillOnboardingHistory(profile)

    return profile
  } catch {
    return null
  }
}

export function saveStoredProfile(profile) {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // Ignore quota or privacy errors
  }
}

export function clearStoredProfile() {
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}

/**
 * Development reset — run in the browser console to replay onboarding:
 * localStorage.removeItem('aurya_profile_v1'); location.reload()
 */
