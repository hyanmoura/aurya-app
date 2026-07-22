import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import useUserProfile from '../../hooks/useUserProfile'
import { ROUTES } from '../../utils/constants'

function getPostAuthRoute(onboardingCompleted) {
  return onboardingCompleted ? ROUTES.HOME : ROUTES.ONBOARDING
}

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const { onboardingCompleted } = useUserProfile()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  if (!onboardingCompleted) {
    return <Navigate to={ROUTES.ONBOARDING} replace />
  }

  return children
}

export function OnboardingRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const { onboardingCompleted } = useUserProfile()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  if (onboardingCompleted) {
    return <Navigate to={ROUTES.HOME} replace />
  }

  return children
}

export function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const { onboardingCompleted } = useUserProfile()

  if (isAuthenticated) {
    return <Navigate to={getPostAuthRoute(onboardingCompleted)} replace />
  }

  return children
}
