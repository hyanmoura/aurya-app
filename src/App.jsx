import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, ProgressProvider } from './context'
import AnimatedRoutes from './components/navigation/AnimatedRoutes'

export default function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <div className="app-container">
          <BrowserRouter>
            <AnimatedRoutes />
          </BrowserRouter>
        </div>
      </ProgressProvider>
    </AuthProvider>
  )
}
