import { useEffect, useMemo, useState } from 'react'
import { getMemoriesFromProfile, loadMemoryThumbnail } from '../services/memoryService'
import { revokePhotoObjectUrl } from '../services/memoryPhotoStorage'
import { getJourneyDayNumber, sortMemoriesByDate } from '../utils/memoryUtils'

export default function useMemories(profile, originDate) {
  const memories = useMemo(
    () => getMemoriesFromProfile(profile),
    [profile],
  )

  const [thumbnails, setThumbnails] = useState({})
  const [selectedMemory, setSelectedMemory] = useState(null)

  useEffect(() => {
    let cancelled = false
    let loadedUrls = []

    async function loadThumbnails() {
      if (memories.length === 0) {
        if (!cancelled) setThumbnails({})
        return
      }

      const next = {}
      const urls = []

      await Promise.all(memories.map(async (memory) => {
        const url = await loadMemoryThumbnail(memory.image)
        if (url && !cancelled) {
          next[memory.id] = url
          urls.push(url)
        } else if (url) {
          revokePhotoObjectUrl(url)
        }
      }))

      if (!cancelled) {
        loadedUrls = urls
        setThumbnails(next)
      }
    }

    loadThumbnails()

    return () => {
      cancelled = true
      loadedUrls.forEach(revokePhotoObjectUrl)
    }
  }, [memories])

  const timelineItems = useMemo(() => {
    const sorted = sortMemoriesByDate(memories)
    return sorted.map((memory) => ({
      ...memory,
      dayNumber: getJourneyDayNumber(memory.date, originDate),
      thumbnailUrl: thumbnails[memory.id] ?? null,
    }))
  }, [memories, originDate, thumbnails])

  return {
    memories,
    timelineItems,
    hasMemories: memories.length > 0,
    selectedMemory,
    setSelectedMemory,
  }
}
