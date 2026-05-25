import type { UserRegistration } from "../types/registration";
import type { Workshop } from "../types/workshop";

// filtro de modalidad
export type ModalityFilter = "ALL" | "ONLINE" | "PRESENTIAL";

// ordenacion por fecha
export type DateOrder = "ASC" | "DESC";

//filtrado por texto, modalidad y ordenacion

export function filterAndSortWorkshops(
  workshops: Workshop[],
  query: string,
  modalityFilter: ModalityFilter,
  dateOrder: DateOrder,
): Workshop[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filteredWorkshops = workshops.filter((workshop) => {

    if (modalityFilter === "ONLINE" && !workshop.online) {
      return false;
    }

    if (modalityFilter === "PRESENTIAL" && workshop.online) {
      return false;
    }

    if (normalizedQuery === "") {
      return true;
    }

    // busqueda por nombre parcial sin diferenciar mayusculas de minusculas
    return workshop.name.toLowerCase().includes(normalizedQuery);
  });

  // ordena la copia, manteniendo intacta la lista filtrada
  return [...filteredWorkshops].sort((firstWorkshop, secondWorkshop) => {
    if (dateOrder === "ASC") {
      return firstWorkshop.startDate.localeCompare(secondWorkshop.startDate);
    }

    return secondWorkshop.startDate.localeCompare(firstWorkshop.startDate);
  });
}

// muestra la inscripcion mas proxima en tiempo del usuario
export function getNextRegistration(
  registrations: UserRegistration[],
  today: string = new Date().toISOString().split("T")[0],
): UserRegistration | undefined {
  const futureRegistrations = registrations.filter(
    (registration) => registration.workshopStartDate >= today,
  );

  return [...futureRegistrations].sort((firstRegistration, secondRegistration) =>
    firstRegistration.workshopStartDate.localeCompare(
      secondRegistration.workshopStartDate,
    ),
  )[0];
}

export function formatDate(date: string): string {
  const [year, month, day] = date.split("-");

  return `${day}/${month}/${year}`;
}