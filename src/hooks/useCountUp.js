import { useEffect, useState } from 'react'

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function useCountUp(target, duration = 900, enabled = true) {
  const shouldAnimate = enabled && !prefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!shouldAnimate) return undefined

    let startTime = null
    let frameId = null

    const animate = (timestamp) => {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(eased * target))

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [target, duration, shouldAnimate])

  return shouldAnimate ? value : target
}
