import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import ProtectedRouter from './components/ProtectedRouter'

function App() {
  const isAuthenticated = !!localStorage.getItem('token');


  return (
    <Routes>
      {/* Route for Login page without layout */}
      <Route path="/" element={<Login />} />

      {/* Route for pages with layout */}
      <Route 
        path="/dashboard"
        element={
          <ProtectedRouter>
              <Layout>
            <Dashboard />
          </Layout>
          </ProtectedRouter>
        }/>
        <Route
        path="/"
        element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App