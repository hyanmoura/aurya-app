export function getTimeGreeting(date = new Date()) {
  const hour = date.getHours()

  if (hour < 12) return 'Bom dia'
  if (hour < 18) return 'Boa tarde'
  return 'Boa noite'
}

export function getFirstName(fullName) {
  if (!fullName || typeof fullName !== 'string') return 'Visitante'
  const normalized = fullName.trim().replace(/\s+/g, ' ')
  if (!normalized) return 'Visitante'
  return normalized.split(' ')[0]
}
