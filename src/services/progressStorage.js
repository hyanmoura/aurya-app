export const PROGRESS_STORAGE_KEY = 'aurya_progress_v1'

export function loadStoredProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (
      !parsed
      || typeof parsed.xp !== 'number'
      || typeof parsed.auryaPoints !== 'number'
      || !Array.isArray(parsed.dailyMissions)
    ) {
      return null
    }

    return {
      xp: parsed.xp,
      auryaPoints: parsed.auryaPoints,
      dailyMissions: parsed.dailyMissions.filter(
        (mission) => mission && typeof mission.id === 'string',
      ).map((mission) => ({
        id: mission.id,
        completed: Boolean(mission.completed),
        rewarded: Boolean(mission.rewarded),
      })),
    }
  } catch {
    return null
  }
}

export function saveStoredProgress(state) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
      xp: state.xp,
      auryaPoints: state.auryaPoints,
      dailyMissions: state.dailyMissions,
    }))
  } catch {
    // Ignore quota or privacy errors
  }
}

export function clearStoredProgress() {
  try {
    localStorage.removeItem(PROGRESS_STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}
