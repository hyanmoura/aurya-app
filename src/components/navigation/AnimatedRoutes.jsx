import { useLocation, Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute, { OnboardingRoute, PublicRoute } from './ProtectedRoute'
import { ROUTES } from '../../utils/constants'

import Splash from '../../pages/Splash'
import Login from '../../pages/Login'
import Onboarding from '../../pages/Onboarding'
import CheckIn from '../../pages/CheckIn'
import Home from '../../pages/Home'
import Journey from '../../pages/Journey'
import Evolution from '../../pages/Evolution'
import Shop from '../../pages/Shop'
import Profile from '../../pages/Profile'
import Challenges from '../../pages/Challenges'
import Club from '../../pages/Club'

export default function AnimatedRoutes() {
  const location = useLocation()

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path={ROUTES.SPLASH} element={<Splash />} />

        <Route
          path={ROUTES.LOGIN}
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path={ROUTES.ONBOARDING}
          element={
            <OnboardingRoute>
              <Onboarding />
            </OnboardingRoute>
          }
        />

        <Route
          path={ROUTES.CHECK_IN}
          element={
            <ProtectedRoute>
              <CheckIn />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.HOME}
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.JOURNEY}
          element={
            <ProtectedRoute>
              <Journey />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.EVOLUTION}
          element={
            <ProtectedRoute>
              <Evolution />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.SHOP}
          element={
            <ProtectedRoute>
              <Shop />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PROFILE}
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.CHALLENGES}
          element={
            <ProtectedRoute>
              <Challenges />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.CLUB}
          element={
            <ProtectedRoute>
              <Club />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={ROUTES.SPLASH} replace />} />
      </Routes>
    </div>
  )
}
