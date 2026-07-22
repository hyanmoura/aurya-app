import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, ProgressProvider, UserProfileProvider } from './context'
import AnimatedRoutes from './components/navigation/AnimatedRoutes'

export default function App() {
  return (
    <AuthProvider>
      <UserProfileProvider>
        <ProgressProvider>
          <div className="app-container">
            <BrowserRouter>
              <AnimatedRoutes />
            </BrowserRouter>
          </div>
        </ProgressProvider>
      </UserProfileProvider>
    </AuthProvider>
  )
}
