// GET http://localhost:8080/workshops

import type { Workshop } from "../types/workshop";

const API_URL = import.meta.env.VITE_API_URL;

// Recupera todos los talleres desde el backend
export async function getWorkshops(): Promise<Workshop[]> {
    const response = await fetch(`${API_URL}/workshops`);

    if (response.status === 204) {
        return [];
    }

    if (!response.ok) {
        throw new Error("No se han podido cargar los talleres");
    }

    return await response.json();
}

// Muestra la información completa de un taller concreto.
export async function getWorkshopById(workshopId: number): Promise<Workshop> {
  const response = await fetch(`${API_URL}/workshops/${workshopId}`);

  if (!response.ok) {
    throw new Error("No se ha podido cargar el taller");
  }

  return await response.json();
}