import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import type { UserRole } from "../types/auth";

interface RequireRoleProps {
  children: ReactNode;
  allowedRoles: UserRole[];
}

function RequireRole({ children, allowedRoles }: RequireRoleProps) {
  // Contiene el rol recibido al iniciar sesión.
  const { session } = useAuth();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  // Se redirige la navegación al panel de su rol
  if (!allowedRoles.includes(session.user.role)) {
    const permittedDashboard =
      session.user.role === "ADMIN" ? "/admin" : "/dashboard";

    return <Navigate to={permittedDashboard} replace />;
  }

  return children;
}

export default RequireRole;
