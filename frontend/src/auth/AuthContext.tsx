import { createContext, useContext, useState, type ReactNode } from "react";
import {
  clearSession,
  getStoredSession,
  loginRequest,
  saveSession,
} from "./authApi";
import type { LoginRequest, StoredSession } from "../types/auth";

interface AuthContextValue {
  session: StoredSession | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (loginData: LoginRequest) => Promise<StoredSession>;
  logout: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Mantiene la sesión global de autenticación y proporciona funciones para iniciar y cerrar sesión
export function AuthProvider({ children }: AuthProviderProps) {
  // La función se ejecuta solo al cargar inicialmente la aplicación.
  // Si ya había una sesión guardada, se recupera para mantener el login
  const [session, setSession] = useState<StoredSession | null>(() =>
    getStoredSession(),
  );

  // Si las credenciales son correctas, se guarda sesión tanto en el estado global como en localStorage, asi mantiene la sesión activa aunque se recargue la página.
  async function login(loginData: LoginRequest): Promise<StoredSession> {
    const newSession = await loginRequest(loginData);

    saveSession(newSession);
    setSession(newSession);

    return newSession;
  }

  function logout(): void {
    clearSession();
    setSession(null);
  }

  const isAuthenticated = session !== null;
  const isAdmin = session?.user.role === "ADMIN";

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated,
        isAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }

  return context;
}
