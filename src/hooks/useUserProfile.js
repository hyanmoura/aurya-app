import { useContext } from 'react'
import { UserProfileContext } from '../context/userProfileContext'

export default function useUserProfile() {
  const context = useContext(UserProfileContext)
  if (!context) {
    throw new Error('useUserProfile must be used within UserProfileProvider')
  }
  return context
}
