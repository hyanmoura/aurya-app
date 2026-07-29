/**
 * Memory record model — prepared for future AI analysis.
 * tags and analysis are reserved for later sprints.
 */

export function createMemoryId() {
  return `memory-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function createEmptyMemoryRecord({
  id,
  checkInId,
  date,
  createdAt,
  auryaIndex,
  streak,
  missionCount,
}) {
  return {
    id,
    checkInId,
    image: id,
    createdAt,
    date,
    auryaIndex,
    streak,
    missionCount,
    tags: [],
    analysis: null,
  }
}

export function createCheckInPhotoRef(memoryId, createdAt) {
  return {
    id: memoryId,
    localPath: memoryId,
    createdAt,
  }
}

export function normalizeMemoryRecord(raw) {
  if (!raw || typeof raw !== 'object') return null
  if (typeof raw.id !== 'string' || typeof raw.checkInId !== 'string') return null

  return {
    id: raw.id,
    checkInId: raw.checkInId,
    image: typeof raw.image === 'string' ? raw.image : raw.id,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    date: typeof raw.date === 'string' ? raw.date : raw.createdAt?.slice(0, 10),
    auryaIndex: typeof raw.auryaIndex === 'number' ? raw.auryaIndex : null,
    streak: typeof raw.streak === 'number' ? raw.streak : 0,
    missionCount: typeof raw.missionCount === 'number' ? raw.missionCount : 0,
    tags: Array.isArray(raw.tags) ? raw.tags.filter((t) => typeof t === 'string') : [],
    analysis: raw.analysis ?? null,
  }
}

export function normalizeCheckInPhoto(raw) {
  if (!raw || typeof raw !== 'object') return null
  if (typeof raw.id !== 'string') return null

  return {
    id: raw.id,
    localPath: typeof raw.localPath === 'string' ? raw.localPath : raw.id,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  }
}

export function normalizeMemories(raw) {
  if (!Array.isArray(raw)) return []
  return raw.map(normalizeMemoryRecord).filter(Boolean)
}

export function getJourneyDayNumber(dateStr, originDateStr) {
  if (!dateStr || !originDateStr) return null

  const [y1, m1, d1] = dateStr.split('-').map(Number)
  const [y2, m2, d2] = originDateStr.split('-').map(Number)
  const date = new Date(y1, m1 - 1, d1)
  const origin = new Date(y2, m2 - 1, d2)
  const diffMs = date.getTime() - origin.getTime()
  const diffDays = Math.floor(diffMs / 86400000)

  return diffDays + 1
}

export function formatMemoryDateLabel(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  })
}

export function sortMemoriesByDate(memories) {
  return [...memories].sort((a, b) => {
    if (a.date === b.date) return a.createdAt.localeCompare(b.createdAt)
    return a.date.localeCompare(b.date)
  })
}
