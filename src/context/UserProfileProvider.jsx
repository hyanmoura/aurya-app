import { useCallback, useEffect, useMemo, useState } from 'react'
import { UserProfileContext } from './userProfileContext'
import {
  createEmptyProfile,
  loadStoredProfile,
  normalizeProfileName,
  saveStoredProfile,
} from '../services/profileStorage'
import {
  applyStreakActivity,
  extractStreakFromProfile,
  mergeStreakIntoProfile,
} from '../services/streakService'
import {
  calculateAuryaIndex,
  calculateDailyIndex,
  calculateUpdatedAuryaIndex,
  INDEX_MIN,
} from '../utils/auryaIndex'
import { savePhotoBlob } from '../services/memoryPhotoStorage'
import {
  createCheckInPhotoRef,
  createEmptyMemoryRecord,
  createMemoryId,
} from '../utils/memoryUtils'
import { getLocalDateString } from '../utils/dateUtils'

function createInitialProfile() {
  return loadStoredProfile() ?? createEmptyProfile()
}

function createOnboardingHistoryEntry(index, createdAt) {
  const date = getLocalDateString(new Date(createdAt))
  return {
    date,
    value: index,
    source: 'onboarding',
    createdAt,
  }
}

function buildCheckInRecord(current, answers) {
  const today = getLocalDateString()
  if (current.lastCheckInDate === today) return null

  const dailyIndex = calculateDailyIndex(answers)
  if (dailyIndex == null) return null

  const previousIndex = current.auryaIndex ?? INDEX_MIN
  const resultingIndex = calculateUpdatedAuryaIndex(previousIndex, dailyIndex)
  const now = new Date().toISOString()

  const checkIn = {
    id: `checkin-${today}`,
    date: today,
    answers,
    dailyIndex,
    previousIndex,
    resultingIndex,
    createdAt: now,
  }

  const hasHistoryForToday = current.auryaIndexHistory.some(
    (entry) => entry.date === today && entry.source === 'daily_check_in',
  )

  const streakResult = applyStreakActivity(extractStreakFromProfile(current), today)

  return {
    checkIn,
    streakResult,
    profile: mergeStreakIntoProfile({
      ...current,
      auryaIndex: resultingIndex,
      lastCheckInDate: today,
      dailyCheckIns: [...current.dailyCheckIns, checkIn],
      auryaIndexHistory: hasHistoryForToday
        ? current.auryaIndexHistory
        : [
          ...current.auryaIndexHistory,
          {
            date: today,
            value: resultingIndex,
            source: 'daily_check_in',
            createdAt: now,
          },
        ],
      updatedAt: now,
    }, streakResult.streak),
  }
}

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(createInitialProfile)

  useEffect(() => {
    saveStoredProfile(profile)
  }, [profile])

  const updateProfile = useCallback((updates) => {
    setProfile((current) => ({
      ...current,
      ...updates,
      updatedAt: new Date().toISOString(),
    }))
  }, [])

  const setName = useCallback((name) => {
    updateProfile({ name: normalizeProfileName(name) })
  }, [updateProfile])

  const toggleEvolutionArea = useCallback((areaId) => {
    setProfile((current) => {
      const exists = current.evolutionAreas.includes(areaId)
      return {
        ...current,
        evolutionAreas: exists
          ? current.evolutionAreas.filter((id) => id !== areaId)
          : [...current.evolutionAreas, areaId],
        updatedAt: new Date().toISOString(),
      }
    })
  }, [])

  const setAssessmentValue = useCallback((key, value) => {
    setProfile((current) => ({
      ...current,
      selfAssessment: {
        ...current.selfAssessment,
        [key]: value,
      },
      updatedAt: new Date().toISOString(),
    }))
  }, [])

  const completeOnboarding = useCallback(() => {
    setProfile((current) => {
      const auryaIndex = calculateAuryaIndex(current.selfAssessment)
      const now = new Date().toISOString()
      const history = current.auryaIndexHistory.length > 0
        ? current.auryaIndexHistory
        : (auryaIndex != null ? [createOnboardingHistoryEntry(auryaIndex, now)] : [])

      return {
        ...current,
        name: normalizeProfileName(current.name),
        auryaIndex,
        onboardingCompleted: true,
        createdAt: current.createdAt ?? now,
        updatedAt: now,
        auryaIndexHistory: history,
      }
    })
  }, [])

  const hasCompletedTodayCheckIn = useCallback(() => {
    const today = getLocalDateString()
    return profile.lastCheckInDate === today
  }, [profile.lastCheckInDate])

  const getLatestCheckIn = useCallback(() => {
    if (profile.dailyCheckIns.length === 0) return null
    return profile.dailyCheckIns[profile.dailyCheckIns.length - 1]
  }, [profile.dailyCheckIns])

  const recordStreakActivity = useCallback(() => {
    const today = getLocalDateString()
    let result = null

    setProfile((current) => {
      const streakResult = applyStreakActivity(extractStreakFromProfile(current), today)
      if (!streakResult.increased) return current

      result = streakResult
      return mergeStreakIntoProfile({
        ...current,
        updatedAt: new Date().toISOString(),
      }, streakResult.streak)
    })

    return result
  }, [])

  const completeDailyCheckIn = useCallback((answers) => {
    let payload = null

    setProfile((current) => {
      const built = buildCheckInRecord(current, answers)
      if (!built) return current
      payload = built
      return built.profile
    })

    return payload
  }, [])

  const attachCheckInPhoto = useCallback(async (checkInId, imageFile, snapshot) => {
    const memoryId = createMemoryId()
    const createdAt = new Date().toISOString()

    await savePhotoBlob(memoryId, imageFile)

    let attached = false

    setProfile((current) => {
      const checkIn = current.dailyCheckIns.find((item) => item.id === checkInId)
      if (!checkIn || checkIn.photo) return current

      const memory = createEmptyMemoryRecord({
        id: memoryId,
        checkInId,
        date: checkIn.date,
        createdAt,
        auryaIndex: snapshot.auryaIndex,
        streak: snapshot.streak,
        missionCount: snapshot.missionCount,
      })

      const photo = createCheckInPhotoRef(memoryId, createdAt)
      attached = true

      return {
        ...current,
        dailyCheckIns: current.dailyCheckIns.map((item) =>
          item.id === checkInId ? { ...item, photo } : item,
        ),
        memories: [...(current.memories ?? []), memory],
        updatedAt: createdAt,
      }
    })

    return attached
  }, [])

  const streak = useMemo(() => extractStreakFromProfile(profile), [profile])

  const value = useMemo(() => ({
    profile,
    streak,
    onboardingCompleted: profile.onboardingCompleted,
    updateProfile,
    setName,
    toggleEvolutionArea,
    setAssessmentValue,
    completeOnboarding,
    hasCompletedTodayCheckIn,
    getLatestCheckIn,
    completeDailyCheckIn,
    attachCheckInPhoto,
    recordStreakActivity,
  }), [
    profile,
    streak,
    updateProfile,
    setName,
    toggleEvolutionArea,
    setAssessmentValue,
    completeOnboarding,
    hasCompletedTodayCheckIn,
    getLatestCheckIn,
    completeDailyCheckIn,
    attachCheckInPhoto,
    recordStreakActivity,
  ])

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  )
}
