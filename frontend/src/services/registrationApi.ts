// GET /users/{id}/registrations
import type { UserRegistration } from "../types/registration";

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