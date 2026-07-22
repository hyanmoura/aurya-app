import { useContext } from 'react'
import { ProgressContext } from '../context/progressContext'

export default function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider')
  }
  return context
}
