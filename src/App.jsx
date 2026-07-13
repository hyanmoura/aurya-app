import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context'
import ProtectedRoute, { PublicRoute } from './components/navigation/ProtectedRoute'
import { ROUTES } from './utils/constants'

import Splash from './pages/Splash'
import Login from './pages/Login'
import Home from './pages/Home'
import Journey from './pages/Journey'
import Shop from './pages/Shop'
import Profile from './pages/Profile'
import Challenges from './pages/Challenges'
import Club from './pages/Club'

export default function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <BrowserRouter>
          <Routes>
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
        </BrowserRouter>
      </div>
    </AuthProvider>
  )
}
