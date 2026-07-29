import { EVOLUTION_AREA_OPTIONS } from './onboardingData'
import { ACTIVITY_TYPES } from '../utils/activityHistory'
import {
  addDaysToDateString,
  daysBetween,
  getLocalDateString,
  getWeekIdentifier,
  parseDateString,
} from '../utils/dateUtils'

const WEEKLY_THOUGHT_STORAGE_KEY = 'aurya_weekly_thought_v1'
const SIGNIFICANT_INDEX_INCREASE = 5

const WEEKLY_THOUGHT_POOL = [
  {
    id: 'silent-change',
    text: 'A mudança costuma ser silenciosa enquanto acontece.',
    contexts: ['early', 'any'],
  },
  {
    id: 'bigger-than-routine',
    text: 'Você está construindo algo maior do que uma rotina.',
    contexts: ['streak', 'any'],
  },
  {
    id: 'story-of-constancy',
    text: 'Sua constância está contando uma história.',
    contexts: ['streak', 'constancy'],
  },
  {
    id: 'small-choices',
    text: 'As pequenas escolhas estão moldando quem você está se tornando.',
    contexts: ['checkins', 'any'],
  },
  {
    id: 'transformation-slow',
    text: 'A transformação acontece aos poucos.',
    contexts: ['early', 'any'],
  },
  {
    id: 'each-record',
    text: 'Cada registro conta um capítulo da sua história.',
    contexts: ['memories', 'checkins'],
  },
  {
    id: 'not-same-person',
    text: 'Você já não é a mesma pessoa do primeiro dia.',
    contexts: ['mature', 'index'],
  },
  {
    id: 'showed-up',
    text: 'Você apareceu por si — e isso importa.',
    contexts: ['streak', 'any'],
  },
  {
    id: 'reserved-time',
    text: 'Reservar tempo para si é um gesto de cuidado profundo.',
    contexts: ['early', 'any'],
  },
  {
    id: 'journey-unfolds',
    text: 'Sua jornada se revela nos detalhes do dia a dia.',
    contexts: ['checkins', 'memories'],
  },
]

const CHAPTER_ICONS = {
  'first-check-in': 'check-in',
  'first-memory': 'memory',
  'first-mission': 'mission',
  'first-week': 'calendar',
  'first-30-days': 'calendar',
  'first-month': 'calendar',
  'streak-7': 'streak',
  'streak-30': 'streak',
  'index-leap': 'index',
  'return-after-break': 'return',
}

function loadWeeklyThoughtState() {
  try {
    const raw = localStorage.getItem(WEEKLY_THOUGHT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return {
      weekId: typeof parsed.weekId === 'string' ? parsed.weekId : null,
      thoughtId: typeof parsed.thoughtId === 'string' ? parsed.thoughtId : null,
    }
  } catch {
    return null
  }
}

function saveWeeklyThoughtState(weekId, thoughtId) {
  try {
    localStorage.setItem(WEEKLY_THOUGHT_STORAGE_KEY, JSON.stringify({ weekId, thoughtId }))
  } catch {
    // Ignore storage errors
  }
}

function resolveJourneyStartDate(profile, streak) {
  if (streak.firstActivityDate) return streak.firstActivityDate
  if (profile.createdAt) return getLocalDateString(new Date(profile.createdAt))
  if (profile.dailyCheckIns.length > 0) return profile.dailyCheckIns[0].date
  return getLocalDateString()
}

function resolveFirstCheckInDate(profile) {
  if (profile.dailyCheckIns.length === 0) return null
  const sorted = [...profile.dailyCheckIns].sort((a, b) => a.date.localeCompare(b.date))
  return sorted[0].date
}

function resolveFirstRegistrationDate(profile, streak) {
  if (profile.createdAt) return getLocalDateString(new Date(profile.createdAt))
  return resolveJourneyStartDate(profile, streak)
}

function formatEvolutionAreas(areaIds) {
  if (!areaIds?.length) return null

  const labels = areaIds
    .map((id) => EVOLUTION_AREA_OPTIONS.find((area) => area.id === id)?.label)
    .filter(Boolean)

  if (labels.length === 0) return null
  if (labels.length === 1) return labels[0].toLowerCase()
  if (labels.length === 2) return `${labels[0].toLowerCase()} e ${labels[1].toLowerCase()}`

  const last = labels[labels.length - 1].toLowerCase()
  const rest = labels.slice(0, -1).map((l) => l.toLowerCase()).join(', ')
  return `${rest} e ${last}`
}

function countCompletedMissions(activityHistory) {
  return activityHistory.filter((event) => event.type === ACTIVITY_TYPES.MISSION).length
}

function getFirstMissionEvent(activityHistory) {
  const missions = activityHistory
    .filter((event) => event.type === ACTIVITY_TYPES.MISSION)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))

  return missions[0] ?? null
}

function getStreakMilestoneEvents(activityHistory) {
  return activityHistory
    .filter((event) => event.type === ACTIVITY_TYPES.STREAK)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

function getInitialAuryaIndex(profile) {
  const onboardingEntry = profile.auryaIndexHistory.find((entry) => entry.source === 'onboarding')
  if (onboardingEntry?.value != null) return onboardingEntry.value
  if (profile.dailyCheckIns.length > 0) {
    const sorted = [...profile.dailyCheckIns].sort((a, b) => a.date.localeCompare(b.date))
    return sorted[0].previousIndex ?? sorted[0].resultingIndex
  }
  return profile.auryaIndex
}

function findSignificantIndexLeap(profile) {
  let best = null

  profile.dailyCheckIns.forEach((checkIn) => {
    if (checkIn.previousIndex == null || checkIn.resultingIndex == null) return
    const delta = checkIn.resultingIndex - checkIn.previousIndex
    if (delta >= SIGNIFICANT_INDEX_INCREASE && (!best || delta > best.delta)) {
      best = { checkIn, delta }
    }
  })

  return best
}

function findReturnAfterBreak(profile) {
  const sorted = [...profile.dailyCheckIns].sort((a, b) => a.date.localeCompare(b.date))
  if (sorted.length < 2) return null

  for (let i = 1; i < sorted.length; i += 1) {
    const gap = daysBetween(sorted[i - 1].date, sorted[i].date)
    if (gap > 1) {
      return sorted[i]
    }
  }

  return null
}

function createChapter({ id, title, description, date, priority }) {
  return {
    id,
    title,
    description,
    date,
    icon: CHAPTER_ICONS[id] ?? 'calendar',
    priority,
  }
}

function buildChapters(profile, streak, activityHistory) {
  const chapters = []
  const journeyStart = resolveJourneyStartDate(profile, streak)
  const firstCheckInDate = resolveFirstCheckInDate(profile)
  const firstMemory = profile.memories?.length
    ? [...profile.memories].sort((a, b) => a.date.localeCompare(b.date))[0]
    : null
  const firstMission = getFirstMissionEvent(activityHistory)
  const indexLeap = findSignificantIndexLeap(profile)
  const returnCheckIn = findReturnAfterBreak(profile)
  const streakEvents = getStreakMilestoneEvents(activityHistory)

  if (firstCheckInDate) {
    chapters.push(createChapter({
      id: 'first-check-in',
      title: 'O primeiro registro',
      description: 'Foi aqui que você decidiu reservar um momento para olhar para si.',
      date: firstCheckInDate,
      priority: 70,
    }))
  }

  if (firstMemory) {
    chapters.push(createChapter({
      id: 'first-memory',
      title: 'O primeiro momento guardado',
      description: 'Uma imagem passou a fazer parte da sua história — íntima e pessoal.',
      date: firstMemory.date,
      priority: 65,
    }))
  }

  if (firstMission) {
    chapters.push(createChapter({
      id: 'first-mission',
      title: 'O primeiro passo concreto',
      description: 'Você transformou intenção em ação — um gesto pequeno, mas significativo.',
      date: firstMission.createdAt.slice(0, 10),
      priority: 60,
    }))
  }

  const firstWeekDate = addDaysToDateString(journeyStart, 6)
  if (daysBetween(journeyStart, getLocalDateString()) >= 6) {
    chapters.push(createChapter({
      id: 'first-week',
      title: 'Uma semana de presença',
      description: 'Hoje faz uma semana desde que você decidiu reservar tempo para cuidar de você.',
      date: firstWeekDate,
      priority: 50,
    }))
  }

  const first30Date = addDaysToDateString(journeyStart, 29)
  if (daysBetween(journeyStart, getLocalDateString()) >= 29) {
    chapters.push(createChapter({
      id: 'first-30-days',
      title: 'Trinta dias de jornada',
      description: 'Um mês se passou — e cada dia registrou uma parte da sua transformação.',
      date: first30Date,
      priority: 55,
    }))
  }

  const startDate = parseDateString(journeyStart)
  const firstMonthComplete = new Date(startDate.getFullYear(), startDate.getMonth() + 1, startDate.getDate())
  const firstMonthDate = getLocalDateString(firstMonthComplete)
  const today = getLocalDateString()

  if (today >= firstMonthDate && firstMonthDate !== journeyStart) {
    chapters.push(createChapter({
      id: 'first-month',
      title: 'O primeiro mês completo',
      description: 'Trinta dias de presença. A constância começou a ganhar forma.',
      date: firstMonthDate,
      priority: 52,
    }))
  }

  const streak7Event = streakEvents.find(
    (event) => Number(event.metadata?.streakDays ?? event.sourceId) === 7,
  )
  if (streak7Event || streak.bestStreak >= 7) {
    chapters.push(createChapter({
      id: 'streak-7',
      title: 'Sete dias seguidos',
      description: 'Foi aqui que sua constância começou a ganhar força.',
      date: streak7Event?.createdAt.slice(0, 10) ?? addDaysToDateString(journeyStart, 6),
      priority: 58,
    }))
  }

  const streak30Event = streakEvents.find(
    (event) => Number(event.metadata?.streakDays ?? event.sourceId) === 30,
  )
  if (streak30Event || streak.bestStreak >= 30) {
    chapters.push(createChapter({
      id: 'streak-30',
      title: 'Trinta dias de sequência',
      description: 'Um mês inteiro aparecendo por si — isso constrói algo profundo.',
      date: streak30Event?.createdAt.slice(0, 10) ?? addDaysToDateString(journeyStart, 29),
      priority: 62,
    }))
  }

  if (indexLeap) {
    chapters.push(createChapter({
      id: 'index-leap',
      title: 'Um salto na sua evolução',
      description: 'Neste dia, algo mudou de forma perceptível — você sentiu a diferença.',
      date: indexLeap.checkIn.date,
      priority: 57,
    }))
  }

  if (returnCheckIn) {
    chapters.push(createChapter({
      id: 'return-after-break',
      title: 'O recomeço',
      description: 'Depois de uma pausa, você voltou. E isso também faz parte da história.',
      date: returnCheckIn.date,
      priority: 45,
    }))
  }

  return chapters.sort((a, b) => {
    if (a.date === b.date) return b.priority - a.priority
    return a.date.localeCompare(b.date)
  })
}

function determineGreatestEvolution(profile, streak, stats) {
  const initialIndex = getInitialAuryaIndex(profile)
  const indexDelta = profile.auryaIndex != null && initialIndex != null
    ? profile.auryaIndex - initialIndex
    : 0

  const scores = {
    constancy: streak.bestStreak * 2 + streak.totalDaysRegistered,
    index: indexDelta * 3,
    presence: stats.checkInCount * 1.5,
    missions: stats.missionCount * 2,
    memories: stats.memoryCount * 1.5,
  }

  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0]

  const labels = {
    constancy: 'na constância',
    index: 'no seu Índice Aurya',
    presence: 'na presença diária',
    missions: 'nas suas escolhas do dia a dia',
    memories: 'no registro dos seus momentos',
  }

  return labels[winner] ?? 'na presença diária'
}

function buildSummary(profile, streak, stats) {
  const areasText = formatEvolutionAreas(profile.evolutionAreas)
  const intro = areasText
    ? `Você iniciou sua jornada buscando ${areasText}.`
    : 'Você iniciou sua jornada reservando tempo para cuidar de si.'

  const checkInLabel = stats.checkInCount === 1 ? 'check-in' : 'check-ins'
  const momentLabel = stats.memoryCount === 1 ? 'momento' : 'momentos'
  const streakLabel = streak.bestStreak === 1 ? 'dia' : 'dias'

  const body = stats.checkInCount > 0 || stats.memoryCount > 0
    ? `Desde então realizou ${stats.checkInCount} ${checkInLabel}, registrou ${stats.memoryCount} ${momentLabel} e manteve uma sequência máxima de ${streak.bestStreak} ${streakLabel}.`
    : 'Sua jornada está começando — cada escolha a partir de agora conta.'

  const evolutionFocus = determineGreatestEvolution(profile, streak, stats)
  const closing = stats.checkInCount > 0
    ? `Sua maior evolução foi ${evolutionFocus}.`
    : 'A transformação acontece aos poucos — e você já deu o primeiro passo.'

  return `${intro} ${body} ${closing}`.trim()
}

function resolveWeeklyContext(profile, streak, stats) {
  const contexts = new Set(['any'])
  const journeyDays = daysBetween(resolveJourneyStartDate(profile, streak), getLocalDateString()) + 1

  if (journeyDays <= 14) contexts.add('early')
  if (journeyDays >= 30) contexts.add('mature')
  if (streak.currentStreak >= 3 || streak.bestStreak >= 7) contexts.add('streak')
  if (streak.bestStreak >= 7) contexts.add('constancy')
  if (stats.checkInCount >= 3) contexts.add('checkins')
  if (stats.memoryCount >= 1) contexts.add('memories')
  if (profile.auryaIndex != null && getInitialAuryaIndex(profile) != null) {
    if (profile.auryaIndex > getInitialAuryaIndex(profile)) contexts.add('index')
  }

  return contexts
}

function buildWeeklyThought(profile, streak, stats, today = getLocalDateString()) {
  const weekId = getWeekIdentifier(today)
  const stored = loadWeeklyThoughtState()

  if (stored?.weekId === weekId && stored.thoughtId) {
    const existing = WEEKLY_THOUGHT_POOL.find((item) => item.id === stored.thoughtId)
    if (existing) return existing.text
  }

  const contexts = resolveWeeklyContext(profile, streak, stats)
  const lastThoughtId = stored?.weekId !== weekId ? stored?.thoughtId : null

  const candidates = WEEKLY_THOUGHT_POOL.filter((item) => {
    if (item.id === lastThoughtId) return false
    return item.contexts.some((ctx) => contexts.has(ctx))
  })

  const pool = candidates.length > 0 ? candidates : WEEKLY_THOUGHT_POOL.filter(
    (item) => item.id !== lastThoughtId,
  )

  const selected = pool[Math.abs(hashString(weekId + profile.name)) % pool.length]
  saveWeeklyThoughtState(weekId, selected.id)

  return selected.text
}

function hashString(value) {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash << 5) - hash) + value.charCodeAt(i)
    hash |= 0
  }
  return hash
}

function buildTimeMemories(profile, streak, today = getLocalDateString()) {
  const memories = []
  const firstCheckInDate = resolveFirstCheckInDate(profile)
  const journeyStart = resolveJourneyStartDate(profile, streak)
  const firstRegistration = resolveFirstRegistrationDate(profile, streak)

  if (firstCheckInDate) {
    const daysSinceFirstCheckIn = daysBetween(firstCheckInDate, today) + 1
    if (daysSinceFirstCheckIn === 30) {
      memories.push({
        id: 'time-30-checkin',
        title: 'Trinta dias do primeiro registro',
        message: 'Hoje faz 30 dias do seu primeiro check-in. Trinta dias olhando para si.',
        date: today,
        milestoneDays: 30,
      })
    }
  }

  const daysSinceJourney = daysBetween(journeyStart, today) + 1
  if (daysSinceJourney === 100) {
    memories.push({
      id: 'time-100-journey',
      title: 'Cem dias de jornada',
      message: 'Hoje faz 100 dias desde que você iniciou sua jornada. Cem dias de presença.',
      date: today,
      milestoneDays: 100,
    })
  }

  const daysSinceRegistration = daysBetween(firstRegistration, today) + 1
  if (daysSinceRegistration === 365) {
    memories.push({
      id: 'time-365-registration',
      title: 'Um ano de história',
      message: 'Hoje completa um ano do seu primeiro registro. Um ano construindo uma nova versão de si.',
      date: today,
      milestoneDays: 365,
    })
  }

  return memories
}

function buildHighlight(profile, streak, stats, today = getLocalDateString()) {
  const journeyStart = resolveJourneyStartDate(profile, streak)
  const journeyDays = daysBetween(journeyStart, today) + 1
  const firstCheckInDate = resolveFirstCheckInDate(profile)
  const firstMemory = profile.memories?.length
    ? [...profile.memories].sort((a, b) => a.date.localeCompare(b.date))[0]
    : null
  const indexLeap = findSignificantIndexLeap(profile)

  const candidates = []

  if (journeyDays >= 100) {
    candidates.push({
      priority: 100,
      id: 'highlight-100-days',
      title: 'Cem dias de jornada',
      message: 'Cem dias desde que você decidiu aparecer por si. Isso é raro — e profundo.',
      date: addDaysToDateString(journeyStart, 99),
    })
  }

  if (journeyDays >= 50) {
    candidates.push({
      priority: 90,
      id: 'highlight-50-days',
      title: 'Cinquenta dias de presença',
      message: 'Cinquenta dias caminhando em direção a quem você quer se tornar.',
      date: addDaysToDateString(journeyStart, 49),
    })
  }

  if (journeyDays >= 30) {
    candidates.push({
      priority: 80,
      id: 'highlight-30-days',
      title: 'Trinta dias de jornada',
      message: 'Um mês inteiro dedicado a si. A transformação já está acontecendo.',
      date: addDaysToDateString(journeyStart, 29),
    })
  }

  if (journeyDays >= 7) {
    candidates.push({
      priority: 70,
      id: 'highlight-7-days',
      title: 'Uma semana de jornada',
      message: 'Sete dias desde o início. Cada um deles conta parte da sua história.',
      date: addDaysToDateString(journeyStart, 6),
    })
  }

  if (firstMemory) {
    candidates.push({
      priority: 65,
      id: 'highlight-first-memory',
      title: 'Seu primeiro momento guardado',
      message: 'Você registrou uma imagem — um capítulo visual da sua transformação.',
      date: firstMemory.date,
    })
  }

  if (firstCheckInDate) {
    candidates.push({
      priority: 60,
      id: 'highlight-first-checkin',
      title: 'O dia em que tudo começou',
      message: 'Seu primeiro check-in. O momento em que você escolheu olhar para si.',
      date: firstCheckInDate,
    })
  }

  if (indexLeap) {
    candidates.push({
      priority: 55,
      id: 'highlight-index-leap',
      title: 'Um salto perceptível',
      message: 'Neste dia, seu Índice Aurya refletiu uma evolução que você já sentia.',
      date: indexLeap.checkIn.date,
    })
  }

  if (streak.bestStreak >= 7) {
    candidates.push({
      priority: 50,
      id: 'highlight-best-streak',
      title: `${streak.bestStreak} dias de sequência`,
      message: 'Sua maior sequência mostra o quanto você tem aparecido por si.',
      date: null,
    })
  }

  if (candidates.length === 0) return null

  return candidates.sort((a, b) => b.priority - a.priority)[0]
}

/**
 * Builds the full transformation narrative from existing user data.
 * Structured for future AI enrichment — no external calls.
 */
export function buildTransformationNarrative({
  profile,
  streak,
  activityHistory = [],
  today = getLocalDateString(),
}) {
  const stats = {
    checkInCount: profile.dailyCheckIns.length,
    memoryCount: profile.memories?.length ?? 0,
    missionCount: countCompletedMissions(activityHistory),
  }

  const summary = buildSummary(profile, streak, stats)
  const weeklyThought = buildWeeklyThought(profile, streak, stats, today)
  const chapters = buildChapters(profile, streak, activityHistory)
  const timeMemories = buildTimeMemories(profile, streak, today)
  const highlight = buildHighlight(profile, streak, stats, today)

  return {
    summary,
    weeklyThought,
    chapters,
    timeMemories,
    highlight,
  }
}

export {
  formatEvolutionAreas,
  resolveJourneyStartDate,
  determineGreatestEvolution,
}
