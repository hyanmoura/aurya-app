import { useCallback, useEffect, useMemo, useState } from 'react'
import { ProgressContext } from './progressContext'
import {
  mockChallengesData,
  mockUser,
  dailyMissionRewardTiers,
} from '../services/mockData'
import { loadStoredProgress, saveStoredProgress } from '../services/progressStorage'

const BASE_XP = mockChallengesData.hero.level.currentXp
const BASE_POINTS = mockUser.auryaPoints
const DAILY_CHALLENGE_TEMPLATES = mockChallengesData.dailyChallenges

function buildInitialDailyMissions() {
  return DAILY_CHALLENGE_TEMPLATES.map((challenge) => ({
    id: challenge.id,
    completed: challenge.status === 'completed',
    rewarded: challenge.status === 'completed',
  }))
}

function mergeDailyMissions(storedMissions) {
  const storedMap = new Map(storedMissions.map((mission) => [mission.id, mission]))

  return DAILY_CHALLENGE_TEMPLATES.map((challenge) => {
    const stored = storedMap.get(challenge.id)
    if (!stored) {
      return { id: challenge.id, completed: false, rewarded: false }
    }
    return {
      id: challenge.id,
      completed: Boolean(stored.completed),
      rewarded: Boolean(stored.rewarded),
    }
  })
}

function createInitialState() {
  const stored = loadStoredProgress()

  if (stored) {
    return {
      xp: stored.xp,
      auryaPoints: stored.auryaPoints,
      dailyMissions: mergeDailyMissions(stored.dailyMissions),
    }
  }

  return {
    xp: BASE_XP,
    auryaPoints: BASE_POINTS,
    dailyMissions: buildInitialDailyMissions(),
  }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(createInitialState)
  const [lastReward, setLastReward] = useState(null)

  useEffect(() => {
    saveStoredProgress(progress)
  }, [progress])

  useEffect(() => {
    if (!lastReward) return undefined

    const timeoutId = window.setTimeout(() => {
      setLastReward(null)
    }, 3500)

    return () => window.clearTimeout(timeoutId)
  }, [lastReward])

  const completeMission = useCallback((missionId) => {
    const template = DAILY_CHALLENGE_TEMPLATES.find((challenge) => challenge.id === missionId)
    if (!template) return { success: false }

    let rewardGranted = null

    setProgress((current) => {
      const mission = current.dailyMissions.find((item) => item.id === missionId)
      if (!mission || mission.completed || mission.rewarded) {
        return current
      }

      rewardGranted = {
        missionId,
        xp: template.xp,
        points: template.points,
      }

      return {
        xp: current.xp + template.xp,
        auryaPoints: current.auryaPoints + template.points,
        dailyMissions: current.dailyMissions.map((item) =>
          item.id === missionId
            ? { ...item, completed: true, rewarded: true }
            : item,
        ),
      }
    })

    if (rewardGranted) {
      setLastReward(rewardGranted)
      return { success: true, ...rewardGranted }
    }

    return { success: false }
  }, [])

  const dailyMissionTasks = useMemo(
    () => progress.dailyMissions.map((mission) => {
      const template = DAILY_CHALLENGE_TEMPLATES.find((challenge) => challenge.id === mission.id)
      return {
        id: mission.id,
        label: template?.title ?? 'Missão',
        completed: mission.completed,
      }
    }),
    [progress.dailyMissions],
  )

  const completedTodayCount = useMemo(
    () => progress.dailyMissions.filter((mission) => mission.completed).length,
    [progress.dailyMissions],
  )

  const allDailyMissionsComplete = completedTodayCount === progress.dailyMissions.length

  const nextPendingMission = useMemo(() => {
    const pending = progress.dailyMissions.find((mission) => !mission.completed)
    if (!pending) return null
    return DAILY_CHALLENGE_TEMPLATES.find((challenge) => challenge.id === pending.id) ?? null
  }, [progress.dailyMissions])

  const getDailyChallengeStatus = useCallback((missionId) => {
    const mission = progress.dailyMissions.find((item) => item.id === missionId)
    if (!mission) return 'pending'
    return mission.completed ? 'completed' : 'pending'
  }, [progress.dailyMissions])

  const getDailyChallenges = useCallback(() => (
    DAILY_CHALLENGE_TEMPLATES.map((challenge) => ({
      ...challenge,
      status: getDailyChallengeStatus(challenge.id) === 'completed' ? 'completed' : 'pending',
    }))
  ), [getDailyChallengeStatus])

  const value = useMemo(() => ({
    xp: progress.xp,
    auryaPoints: progress.auryaPoints,
    dailyMissions: progress.dailyMissions,
    dailyMissionTasks,
    completedTodayCount,
    allDailyMissionsComplete,
    nextPendingMission,
    lastReward,
    completeMission,
    getDailyChallengeStatus,
    getDailyChallenges,
    rewardTiers: dailyMissionRewardTiers,
  }), [
    progress.xp,
    progress.auryaPoints,
    progress.dailyMissions,
    dailyMissionTasks,
    completedTodayCount,
    allDailyMissionsComplete,
    nextPendingMission,
    lastReward,
    completeMission,
    getDailyChallengeStatus,
    getDailyChallenges,
  ])

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
