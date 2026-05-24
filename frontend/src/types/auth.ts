// Roles de studyFlow.
export type UserRole = "USER" | "ADMIN";

// Datos que el formulario login envia al backend
export interface LoginRequest {
  username: string;
  password: string;
}

// Datos del UserInDto del backend para registrar un usuario.
export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  fullName: string;
  phone: number;
  gender: "FEMALE" | "MALE" | "OTHER" | "PREFER_NOT_TO_SAY";
  ageGroup:
    | "UNDER_18"
    | "BETWEEN_18_24"
    | "BETWEEN_25_34"
    | "BETWEEN_35_44"
    | "BETWEEN_45_54"
    | "BETWEEN_55_64"
    | "OVER_65"
    | "PREFER_NOT_TO_SAY";
}

// Información del usuario autenticado para conservar la sesión activa
export interface AuthUser {
  id: number;
  username: string;
  role: UserRole;
}

// Respuesta que devuelve POST /auth/login en el backend.
export interface LoginResponse {
  token: string;
  id: number;
  username: string;
  role: UserRole;
}

// se guarda en localStorage para mantener la sesion activa
// Se guarda el token junto con los datos necesarios para la navegación por rol.
export interface StoredSession {
  token: string;
  user: AuthUser;
}
