import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from './AuthContext'

interface RequireAuthProps {
  children: ReactNode
}

function RequireAuth({ children }: RequireAuthProps) {
  // comprueba si existe usuario autenticado
  const { isAuthenticated } = useAuth()

  // guarda la ruta que el usuario quiere visitar
  const location = useLocation()

  // Si no hay sesión, envia al login.
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Si existe sesión, muestra la página protegida.
  return children
}

export default RequireAuth