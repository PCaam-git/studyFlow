import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  StoredSession,
} from "../types/auth";

const API_URL = import.meta.env.VITE_API_URL;

const SESSION_KEY = "studyFlow_session";

export async function loginRequest(
  loginData: LoginRequest,
): Promise<StoredSession> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  });

  if (!response.ok) {
    throw new Error("Usuario o contraseña incorrectos");
  }

  const data: LoginResponse = await response.json();

  return {
    token: data.token,
    user: {
      id: data.id,
      username: data.username,
      role: data.role,
    },
  };
}

// post /users para registrar un nuevo usuario, si no se ha podido crear la cuenta lanza un error.
export async function registerRequest(
  registerData: RegisterRequest,
): Promise<void> {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(registerData),
  });

  if (!response.ok) {
    throw new Error("No se ha podido crear la cuenta");
  }
}

/**
 * Guarda la sesión para mantener al usuario autenticado si recarga la página.
 */
export function saveSession(session: StoredSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

//Recupera la sesión almacenada al abrir la aplicación.
export function getStoredSession(): StoredSession | null {
  const storedSession = localStorage.getItem(SESSION_KEY);

  if (!storedSession) {
    return null;
  }

  try {
    return JSON.parse(storedSession) as StoredSession;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

//Elimina los datos de sesión al cerrar sesión.
export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
