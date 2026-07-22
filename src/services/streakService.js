import { getLocalDateString } from '../utils/dateUtils'

export const STREAK_MILESTONES = [1, 3, 7, 14, 30, 50, 100]

export function createEmptyStreakState() {
  return {
    currentStreak: 0,
    bestStreak: 0,
    lastActivityDate: null,
    totalDaysRegistered: 0,
    firstActivityDate: null,
    unlockedStreakMilestones: [],
  }
}

export function getPreviousDateString(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  date.setDate(date.getDate() - 1)
  return getLocalDateString(date)
}

export function reconcileStreakOnLoad(streak, today = getLocalDateString()) {
  if (!streak.lastActivityDate) return streak

  const yesterday = getPreviousDateString(today)
  if (
    streak.lastActivityDate === today
    || streak.lastActivityDate === yesterday
  ) {
    return streak
  }

  if (streak.currentStreak === 0) return streak

  return {
    ...streak,
    currentStreak: 0,
  }
}

export function isStreakBroken(streak, today = getLocalDateString()) {
  if (!streak.lastActivityDate || streak.bestStreak === 0) return false
  if (streak.currentStreak > 0) return false

  const yesterday = getPreviousDateString(today)
  return (
    streak.lastActivityDate !== today
    && streak.lastActivityDate !== yesterday
  )
}

export function applyStreakActivity(streak, today = getLocalDateString()) {
  if (streak.lastActivityDate === today) {
    return {
      streak,
      increased: false,
      newMilestones: [],
    }
  }

  const yesterday = getPreviousDateString(today)
  let nextCurrent = 1

  if (streak.lastActivityDate === yesterday) {
    nextCurrent = streak.currentStreak + 1
  }

  const nextBest = Math.max(streak.bestStreak, nextCurrent)
  const nextTotal = streak.totalDaysRegistered + 1
  const nextFirst = streak.firstActivityDate ?? today

  const unlockedSet = new Set(streak.unlockedStreakMilestones)
  const newMilestones = STREAK_MILESTONES.filter(
    (milestone) => nextCurrent >= milestone && !unlockedSet.has(milestone),
  )

  return {
    streak: {
      currentStreak: nextCurrent,
      bestStreak: nextBest,
      lastActivityDate: today,
      totalDaysRegistered: nextTotal,
      firstActivityDate: nextFirst,
      unlockedStreakMilestones: [
        ...streak.unlockedStreakMilestones,
        ...newMilestones,
      ],
    },
    increased: true,
    newMilestones,
  }
}

export function getStreakMessage(currentStreak) {
  if (currentStreak <= 2) return 'Todo hábito começa pequeno.'
  if (currentStreak <= 6) return 'Você está criando uma rotina.'
  if (currentStreak <= 13) return 'Uma semana de cuidado com você.'
  if (currentStreak <= 29) return 'A constância está virando parte da sua vida.'
  if (currentStreak <= 59) return 'Um mês inteiro evoluindo.'
  if (currentStreak <= 99) return 'Poucas pessoas chegam até aqui.'
  return 'Você construiu um verdadeiro estilo de vida.'
}

export function getStreakHumanized(currentStreak) {
  if (currentStreak === 0) return null
  if (currentStreak === 1) return 'Você reservou 1 dia para cuidar de si.'
  return `Você já reservou ${currentStreak} dias para cuidar de si.`
}

export function getStreakBreakCopy() {
  return {
    title: 'Ontem não aconteceu.',
    message: 'Hoje é uma ótima oportunidade para recomeçar.',
  }
}

export function getMilestoneLabel(days) {
  const labels = {
    1: 'Primeiro dia de constância',
    3: '3 dias de constância',
    7: '7 dias de constância',
    14: '14 dias de constância',
    30: '30 dias de constância',
    50: '50 dias de constância',
    100: '100 dias de constância',
  }
  return labels[days] ?? `${days} dias de constância`
}

export function extractStreakFromProfile(profile) {
  return {
    currentStreak: profile.currentStreak ?? 0,
    bestStreak: profile.bestStreak ?? 0,
    lastActivityDate: profile.lastActivityDate ?? null,
    totalDaysRegistered: profile.totalDaysRegistered ?? 0,
    firstActivityDate: profile.firstActivityDate ?? null,
    unlockedStreakMilestones: Array.isArray(profile.unlockedStreakMilestones)
      ? profile.unlockedStreakMilestones.filter((n) => typeof n === 'number')
      : [],
  }
}

export function mergeStreakIntoProfile(profile, streak) {
  return {
    ...profile,
    currentStreak: streak.currentStreak,
    bestStreak: streak.bestStreak,
    lastActivityDate: streak.lastActivityDate,
    totalDaysRegistered: streak.totalDaysRegistered,
    firstActivityDate: streak.firstActivityDate,
    unlockedStreakMilestones: streak.unlockedStreakMilestones,
  }
}
