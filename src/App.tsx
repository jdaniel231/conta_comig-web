import './App.css'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <Routes>
      {/* Route for Login page without layout */}
      <Route path="/" element={<Login />} />

      {/* Route for pages with layout */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

export default App