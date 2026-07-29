import {
  deletePhotoBlob,
  getPhotoBlob,
  getPhotoObjectUrl,
  savePhotoBlob,
} from './memoryPhotoStorage'
import {
  createCheckInPhotoRef,
  createEmptyMemoryRecord,
  createMemoryId,
  normalizeMemories,
  sortMemoriesByDate,
} from '../utils/memoryUtils'

export async function attachPhotoToCheckIn(profile, checkInId, imageFile, snapshot) {
  const checkIn = profile.dailyCheckIns.find((item) => item.id === checkInId)
  if (!checkIn || checkIn.photo) {
    return { success: false, reason: 'check_in_unavailable' }
  }

  const memoryId = createMemoryId()
  const createdAt = new Date().toISOString()

  await savePhotoBlob(memoryId, imageFile)

  const memory = createEmptyMemoryRecord({
    id: memoryId,
    checkInId,
    date: checkIn.date,
    createdAt,
    auryaIndex: snapshot.auryaIndex,
    streak: snapshot.streak,
    missionCount: snapshot.missionCount,
  })

  const photo = createCheckInPhotoRef(memoryId, createdAt)

  return {
    success: true,
    memory,
    photo,
    dailyCheckIns: profile.dailyCheckIns.map((item) =>
      item.id === checkInId ? { ...item, photo } : item,
    ),
    memories: [...(profile.memories ?? []), memory],
  }
}

export async function removePhotoFromCheckIn(profile, checkInId) {
  const checkIn = profile.dailyCheckIns.find((item) => item.id === checkInId)
  if (!checkIn?.photo) return null

  await deletePhotoBlob(checkIn.photo.id)

  return {
    dailyCheckIns: profile.dailyCheckIns.map((item) =>
      item.id === checkInId ? { ...item, photo: null } : item,
    ),
    memories: (profile.memories ?? []).filter((m) => m.checkInId !== checkInId),
  }
}

export function getMemoriesFromProfile(profile) {
  return sortMemoriesByDate(normalizeMemories(profile.memories))
}

export async function loadMemoryThumbnail(memoryId) {
  return getPhotoObjectUrl(memoryId)
}

export async function loadMemoryFullImage(memoryId) {
  const blob = await getPhotoBlob(memoryId)
  if (!blob) return null
  return URL.createObjectURL(blob)
}

export { getPhotoObjectUrl }
