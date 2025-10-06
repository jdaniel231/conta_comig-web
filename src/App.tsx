import './App.css'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Layout from './components/layout/Layout'

function App() {
  return (
    <Routes>
      {/* Route for Login page without layout */}
      <Route path="/" element={<Login />} />

      {/* Route for pages with layout */}
      <Route element={<Layout />}>
        {/* Add your other routes here that should have the layout */}
        {/* For example: */}
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
      </Route>
    </Routes>
  )
}

export default App