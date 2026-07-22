import { useCallback, useEffect, useMemo, useState } from 'react'
import { ProgressContext } from './progressContext'
import {
  mockChallengesData,
  mockUser,
  dailyMissionRewardTiers,
} from '../services/mockData'
import {
  mockFeaturedRewards,
  mockPartnerRewards,
} from '../services/mockClubData'
import { loadStoredProgress, saveStoredProgress } from '../services/progressStorage'
import {
  appendUniqueEvents,
  createCheckInEvent,
  createMissionEvent,
  createStreakMilestoneEvent,
  detectLevelUp,
  detectNewRewardUnlocks,
  getUnlockableRewardIds,
} from '../utils/activityHistory'
import { getLevelFromXp } from '../utils/levelUtils'

const BASE_XP = mockChallengesData.hero.level.currentXp
const BASE_POINTS = mockUser.auryaPoints
const DAILY_CHALLENGE_TEMPLATES = mockChallengesData.dailyChallenges
const REWARDS_CATALOG = [...mockPartnerRewards, ...mockFeaturedRewards]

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
  const stored = loadStoredProgress(REWARDS_CATALOG)

  if (stored) {
    return {
      xp: stored.xp,
      auryaPoints: stored.auryaPoints,
      dailyMissions: mergeDailyMissions(stored.dailyMissions),
      activityHistory: stored.activityHistory,
      unlockedRewardIds: stored.unlockedRewardIds,
    }
  }

  return {
    xp: BASE_XP,
    auryaPoints: BASE_POINTS,
    dailyMissions: buildInitialDailyMissions(),
    activityHistory: [],
    unlockedRewardIds: getUnlockableRewardIds(BASE_XP, BASE_POINTS, REWARDS_CATALOG),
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

      const prevXp = current.xp
      const prevPoints = current.auryaPoints
      const nextXp = prevXp + template.xp
      const nextPoints = prevPoints + template.points

      const newEvents = [createMissionEvent(missionId, template)]

      const levelEvent = detectLevelUp(prevXp, nextXp)
      if (levelEvent) newEvents.push(levelEvent)

      const { events: rewardEvents, unlockedRewardIds } = detectNewRewardUnlocks(
        prevPoints,
        nextPoints,
        prevXp,
        nextXp,
        REWARDS_CATALOG,
        current.unlockedRewardIds,
      )

      newEvents.push(...rewardEvents)

      rewardGranted = {
        missionId,
        xp: template.xp,
        points: template.points,
      }

      return {
        xp: nextXp,
        auryaPoints: nextPoints,
        dailyMissions: current.dailyMissions.map((item) =>
          item.id === missionId
            ? { ...item, completed: true, rewarded: true }
            : item,
        ),
        activityHistory: appendUniqueEvents(current.activityHistory, newEvents),
        unlockedRewardIds,
      }
    })

    if (rewardGranted) {
      setLastReward(rewardGranted)
      return { success: true, ...rewardGranted }
    }

    return { success: false }
  }, [])

  const recordCheckInActivity = useCallback((checkIn) => {
    if (!checkIn) return false

    setProgress((current) => ({
      ...current,
      activityHistory: appendUniqueEvents(
        current.activityHistory,
        [createCheckInEvent(checkIn)],
      ),
    }))

    return true
  }, [])

  const recordStreakMilestones = useCallback((milestones) => {
    if (!milestones?.length) return false

    const events = milestones.map(createStreakMilestoneEvent)

    setProgress((current) => ({
      ...current,
      activityHistory: appendUniqueEvents(current.activityHistory, events),
    }))

    return true
  }, [])

  const level = useMemo(() => getLevelFromXp(progress.xp), [progress.xp])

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
    activityHistory: progress.activityHistory,
    level,
    dailyMissionTasks,
    completedTodayCount,
    allDailyMissionsComplete,
    nextPendingMission,
    lastReward,
    completeMission,
    recordCheckInActivity,
    recordStreakMilestones,
    getDailyChallengeStatus,
    getDailyChallenges,
    rewardTiers: dailyMissionRewardTiers,
  }), [
    progress.xp,
    progress.auryaPoints,
    progress.dailyMissions,
    progress.activityHistory,
    level,
    dailyMissionTasks,
    completedTodayCount,
    allDailyMissionsComplete,
    nextPendingMission,
    lastReward,
    completeMission,
    recordCheckInActivity,
    recordStreakMilestones,
    getDailyChallengeStatus,
    getDailyChallenges,
  ])

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
