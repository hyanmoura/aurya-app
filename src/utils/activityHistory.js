import { getLevelFromXp } from './levelUtils'

export const ACTIVITY_TYPES = {
  MISSION: 'mission_completed',
  LEVEL_UP: 'level_up',
  REWARD: 'reward_unlocked',
  STREAK: 'streak',
  DAILY_CHECK_IN: 'daily_check_in',
}

export function createMissionEvent(missionId, template) {
  return {
    id: `mission-${missionId}`,
    type: ACTIVITY_TYPES.MISSION,
    sourceId: missionId,
    title: 'Mais um passo na sua evolução',
    description: `Você concluiu "${template.title}".`,
    xp: template.xp,
    points: template.points,
    createdAt: new Date().toISOString(),
  }
}

export function createStreakMilestoneEvent(days) {
  const titles = {
    1: 'Primeiro dia',
    3: '3 dias de constância',
    7: '7 dias de constância',
    14: '14 dias de constância',
    30: '30 dias de constância',
    50: '50 dias de constância',
    100: '100 dias de constância',
  }

  return {
    id: `streak-milestone-${days}`,
    type: ACTIVITY_TYPES.STREAK,
    sourceId: String(days),
    title: titles[days] ?? `${days} dias de constância`,
    description: 'Sua presença diária está construindo algo duradouro.',
    xp: 0,
    points: 0,
    createdAt: new Date().toISOString(),
    metadata: { streakDays: days },
  }
}

export function createCheckInEvent(checkIn) {
  return {
    id: checkIn.id,
    type: ACTIVITY_TYPES.DAILY_CHECK_IN,
    sourceId: checkIn.date,
    title: 'Seu momento de hoje',
    description: 'Você registrou como estava se sentindo e acompanhou sua evolução.',
    xp: 0,
    points: 0,
    createdAt: checkIn.createdAt,
    metadata: {
      dailyIndex: checkIn.dailyIndex,
      previousIndex: checkIn.previousIndex,
      resultingIndex: checkIn.resultingIndex,
    },
  }
}

export function createLevelUpEvent(levelName) {
  return {
    id: `level-${levelName}`,
    type: ACTIVITY_TYPES.LEVEL_UP,
    sourceId: levelName,
    title: 'Novo nível',
    description: `Você alcançou o nível ${levelName}.`,
    xp: 0,
    points: 0,
    createdAt: new Date().toISOString(),
  }
}

export function createRewardUnlockedEvent(reward) {
  return {
    id: `reward-${reward.id}`,
    type: ACTIVITY_TYPES.REWARD,
    sourceId: reward.id,
    title: 'Benefício desbloqueado',
    description: `${reward.title} disponível no Clube.`,
    xp: 0,
    points: 0,
    createdAt: new Date().toISOString(),
  }
}

export function hasActivityEvent(history, type, sourceId) {
  return history.some(
    (event) => event.type === type && event.sourceId === sourceId,
  )
}

export function appendUniqueEvents(history, events) {
  const next = [...history]

  events.forEach((event) => {
    if (!hasActivityEvent(next, event.type, event.sourceId)) {
      next.unshift(event)
    }
  })

  return next
}

export function normalizeActivityHistory(raw) {
  if (!Array.isArray(raw)) return []

  const validTypes = Object.values(ACTIVITY_TYPES)

  return raw
    .filter(
      (event) =>
        event
        && typeof event.id === 'string'
        && validTypes.includes(event.type)
        && typeof event.title === 'string',
    )
    .map((event) => ({
      id: event.id,
      type: event.type,
      sourceId: event.sourceId ?? event.id,
      title: event.title,
      description: event.description ?? '',
      xp: typeof event.xp === 'number' ? event.xp : 0,
      points: typeof event.points === 'number' ? event.points : 0,
      createdAt: event.createdAt ?? new Date().toISOString(),
      metadata: event.metadata && typeof event.metadata === 'object' ? event.metadata : undefined,
    }))
}

export function filterActivityHistory(history, filter) {
  if (filter === 'missions') {
    return history.filter((event) => event.type === ACTIVITY_TYPES.MISSION)
  }

  if (filter === 'checkins') {
    return history.filter((event) => event.type === ACTIVITY_TYPES.DAILY_CHECK_IN)
  }

  if (filter === 'achievements') {
    return history.filter((event) =>
      [ACTIVITY_TYPES.LEVEL_UP, ACTIVITY_TYPES.REWARD, ACTIVITY_TYPES.STREAK].includes(event.type),
    )
  }

  return history
}

export function formatRelativeTime(isoString) {
  const date = new Date(isoString)
  const now = Date.now()
  const diffMs = now - date.getTime()

  if (Number.isNaN(diffMs) || diffMs < 0) return 'Recentemente'

  const minutes = Math.floor(diffMs / 60000)
  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `Há ${minutes} min`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `Há ${hours} h`

  const days = Math.floor(hours / 24)
  if (days === 1) return 'Ontem'
  if (days < 7) return `Há ${days} dias`

  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  })
}

export function getUnlockableRewardIds(totalXp, points, rewards) {
  const level = getLevelFromXp(totalXp)

  return rewards
    .filter((reward) => {
      if (reward.status === 'redeemed') return false
      if (reward.minLevel === 'Lúmen' && level.name !== 'Lúmen') return false
      return points >= reward.pointsCost
    })
    .map((reward) => reward.id)
}

export function detectNewRewardUnlocks(prevPoints, nextPoints, prevXp, nextXp, rewards, unlockedIds) {
  const nextLevel = getLevelFromXp(nextXp).name
  const unlockedSet = new Set(unlockedIds)
  const events = []

  rewards.forEach((reward) => {
    if (unlockedSet.has(reward.id) || reward.status === 'redeemed') return

    const meetsLevel = reward.minLevel !== 'Lúmen' || nextLevel === 'Lúmen'
    const wasAffordable = prevPoints >= reward.pointsCost && meetsLevel
    const isAffordable = nextPoints >= reward.pointsCost && meetsLevel

    if (isAffordable && !wasAffordable) {
      events.push(createRewardUnlockedEvent(reward))
      unlockedSet.add(reward.id)
    }
  })

  return { events, unlockedRewardIds: [...unlockedSet] }
}

export function detectLevelUp(prevXp, nextXp) {
  const prevLevel = getLevelFromXp(prevXp).name
  const nextLevel = getLevelFromXp(nextXp).name

  if (prevLevel === nextLevel) return null
  return createLevelUpEvent(nextLevel)
}
