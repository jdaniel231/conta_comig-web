import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Categories from './pages/categories/Index'
import CategorieNew from './pages/categories/New'
import CategorieEdit from './pages/categories/Edit'
import ProtectedLayout from './components/layout/ProtectedLayout'
import Accounts from './pages/Accounts/Index'
import AccountsNew from './pages/Accounts/New'
import AccountsEdit from './pages/Accounts/Edit'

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
        <Route path="/contas" element={<Accounts />} />
        <Route path="/contas/nova" element={<AccountsNew />} />
        <Route path="/contas/editar/:id" element={<AccountsEdit />} />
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