import { useMemo } from 'react'
import { buildTransformationNarrative } from '../services/transformationNarrativeService'

export default function useTransformationNarrative(profile, streak, activityHistory) {
  return useMemo(
    () => buildTransformationNarrative({ profile, streak, activityHistory }),
    [profile, streak, activityHistory],
  )
}
