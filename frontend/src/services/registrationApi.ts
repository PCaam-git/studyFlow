// GET /users/{id}/registrations
import type {
  UserRegistration,
  RegistrationRequest, AdminRegistration,
} from "../types/registration";

const API_URL = import.meta.env.VITE_API_URL;

// Recupera las inscripciones del usuario autenticado
export async function getUserRegistrations(
  userId: number,
  token: string,
): Promise<UserRegistration[]> {
  const response = await fetch(`${API_URL}/users/${userId}/registrations`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 204) {
    return [];
  }

  if (!response.ok) {
    throw new Error("No se han podido cargar las inscripciones");
  }

  return await response.json();
}

// Crea una inscripción del usuario autenticado en el taller seleccionado.
export async function createRegistration(
  registrationData: RegistrationRequest,
  token: string,
): Promise<void> {
  const response = await fetch(`${API_URL}/registrations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(registrationData),
  });

  if (!response.ok) {
    throw new Error("No se ha podido realizar la inscripción");
  }
}

// Recoge todas las inscripciones
// Endpoint solo para usuario con rol Admin.
export async function getAllRegistrations(
  token: string,
): Promise<AdminRegistration[]> {
  const response = await fetch(`${API_URL}/registrations`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

if (response.status === 204) {
  return [];
}

if (!response.ok) {
  throw new Error("No se han podido cargar las inscripciones registradas");
}

return await response.json();
}
