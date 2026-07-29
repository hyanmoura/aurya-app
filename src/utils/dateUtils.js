/**
 * Returns the local calendar date as YYYY-MM-DD without relying on UTC.
 */
export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return '—'
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function parseDateString(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function daysBetween(startDateStr, endDateStr) {
  if (!startDateStr || !endDateStr) return 0
  const start = parseDateString(startDateStr)
  const end = parseDateString(endDateStr)
  const diffMs = end.getTime() - start.getTime()
  return Math.floor(diffMs / 86400000)
}

export function addDaysToDateString(dateStr, days) {
  const date = parseDateString(dateStr)
  date.setDate(date.getDate() + days)
  return getLocalDateString(date)
}

export function getWeekIdentifier(dateStr = getLocalDateString()) {
  const date = parseDateString(dateStr)
  const dayOfWeek = (date.getDay() + 6) % 7
  const thursday = new Date(date)
  thursday.setDate(date.getDate() - dayOfWeek + 3)
  const yearStart = new Date(thursday.getFullYear(), 0, 1)
  const weekNumber = 1 + Math.round(
    ((thursday.getTime() - yearStart.getTime()) / 86400000 - 3 + yearStart.getDay()) / 7,
  )
  return `${thursday.getFullYear()}-W${String(weekNumber).padStart(2, '0')}`
}
