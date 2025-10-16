import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Import all screens
import Login from './screens/Login'
import PrivateHome from './screens/PrivateHome'
import Onboarding from './screens/Onboarding'
import Intake from './screens/Intake'
import Scheduling from './screens/Scheduling'
import LiveSession from './screens/LiveSession'
import Module1 from './screens/Module1'
import Module2 from './screens/Module2'
import Module3 from './screens/Module3'
import Module4 from './screens/Module4'
import Materials from './screens/Materials'
import Feedback from './screens/Feedback'
import Dashboard from './screens/Dashboard'
import ExportReport from './screens/ExportReport'
import Help from './screens/Help'
import EssentialTools from './screens/EssentialTools'
import AIChatbot from './components/AIChatbot'
import LandingPage from './screens/LandingPage'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState('client') // 'client' or 'consultant'
  const [appState, setAppState] = useState({
    onboardingComplete: false,
    intakeComplete: false,
    schedulingComplete: false,
    currentModule: 0,
    modules: [
      { id: 1, status: 'not_started', deliverable: null },
      { id: 2, status: 'not_started', deliverable: null },
      { id: 3, status: 'not_started', deliverable: null },
      { id: 4, status: 'not_started', deliverable: null }
    ],
    materials: [],
    tasks: [],
    feedback: [],
    testimonial: null,
    intakeData: null,
    appointments: []
  })

  useEffect(() => {
    // Load state from localStorage
    const savedState = localStorage.getItem('aiUpgradeState')
    if (savedState) {
      setAppState(JSON.parse(savedState))
    }
    const savedAuth = localStorage.getItem('aiUpgradeAuth')
    if (savedAuth) {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    // Save state to localStorage
    localStorage.setItem('aiUpgradeState', JSON.stringify(appState))
  }, [appState])

  const handleLogin = (role = 'client') => {
    setIsAuthenticated(true)
    setUserRole(role)
    localStorage.setItem('aiUpgradeAuth', 'true')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('aiUpgradeAuth')
  }

  const updateAppState = (updates) => {
    setAppState(prev => ({ ...prev, ...updates }))
  }

  return (
    <Router>
      <AIChatbot />
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
              <Navigate to="/home" /> : 
              <Login onLogin={handleLogin} />
          } 
        />
        
        <Route 
          path="/home" 
          element={
            isAuthenticated ? 
              <PrivateHome 
                appState={appState} 
                updateAppState={updateAppState}
                onLogout={handleLogout}
                userRole={userRole}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/onboarding" 
          element={
            isAuthenticated ? 
              <Onboarding 
                appState={appState} 
                updateAppState={updateAppState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/intake" 
          element={
            isAuthenticated ? 
              <Intake 
                appState={appState} 
                updateAppState={updateAppState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/scheduling" 
          element={
            isAuthenticated ? 
              <Scheduling 
                appState={appState} 
                updateAppState={updateAppState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/live-session" 
          element={
            isAuthenticated ? 
              <LiveSession 
                appState={appState} 
                updateAppState={updateAppState}
                userRole={userRole}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/module/1" 
          element={
            isAuthenticated ? 
              <Module1 
                appState={appState} 
                updateAppState={updateAppState}
                userRole={userRole}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/module/2" 
          element={
            isAuthenticated ? 
              <Module2 
                appState={appState} 
                updateAppState={updateAppState}
                userRole={userRole}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/module/3" 
          element={
            isAuthenticated ? 
              <Module3 
                appState={appState} 
                updateAppState={updateAppState}
                userRole={userRole}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/module/4" 
          element={
            isAuthenticated ? 
              <Module4 
                appState={appState} 
                updateAppState={updateAppState}
                userRole={userRole}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/materials" 
          element={
            isAuthenticated ? 
              <Materials 
                appState={appState} 
                updateAppState={updateAppState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/feedback/:moduleId" 
          element={
            isAuthenticated ? 
              <Feedback 
                appState={appState} 
                updateAppState={updateAppState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? 
              <Dashboard 
                appState={appState} 
                updateAppState={updateAppState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/export-report" 
          element={
            isAuthenticated ? 
              <ExportReport 
                appState={appState}
              /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/help" 
          element={
            isAuthenticated ? 
              <Help /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/essential-tools" 
          element={
            isAuthenticated ? 
              <EssentialTools /> : 
              <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/" 
          element={<LandingPage />} 
        />
      </Routes>
    </Router>
  )
}

export default App

