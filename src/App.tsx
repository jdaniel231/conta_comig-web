import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Categories from './pages/categories/Index'
import CategorieNew from './pages/categories/New'
import CategorieEdit from './pages/categories/Edit'
import ProtectedLayout from './components/layout/ProtectedLayout'

function App() {
  const isAuthenticated = !!localStorage.getItem('token');


  return (
    <Routes>
      {/* Route for Login page without layout */}
      <Route path="/" element={<Login />} />

      {/* Protected routes with layout */}
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/categorias" element={<Categories />} />
        <Route path="/categorias/nova" element={<CategorieNew />} />
        <Route path="/categorias/editar/:id" element={<CategorieEdit />} />
      </Route>

      <Route
        path="/"
        element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App