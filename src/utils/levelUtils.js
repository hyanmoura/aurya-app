export const LEVEL_THRESHOLDS = [
  { name: 'Aurora', emoji: '✨', minXp: 0, maxXp: 600, nextLevel: 'Lúmen' },
  { name: 'Lúmen', emoji: '✦', minXp: 600, maxXp: 1200, nextLevel: null },
]

export function getLevelFromXp(totalXp) {
  let current = LEVEL_THRESHOLDS[0]

  for (const level of LEVEL_THRESHOLDS) {
    if (totalXp >= level.minXp) current = level
  }

  return {
    name: current.name,
    emoji: current.emoji,
    currentXp: totalXp,
    maxXp: current.maxXp,
    minXp: current.minXp,
    nextLevel: current.nextLevel,
  }
}
