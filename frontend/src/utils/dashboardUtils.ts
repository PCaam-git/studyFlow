import type { UserRegistration, AdminRegistration } from "../types/registration";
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

export type PaymentFilter = "ALL" | "PENDING" | "PAID";

export type WorkshopOrder = "ASC" | "DESC";

 // Filtra las inscripciones en el panel admin por usuario o taller.
 // Después aplica el filtro de pago y ordena por nombre de taller.
export function filterAndSortAdminRegistrations(
  registrations: AdminRegistration[],
  query: string,
  paymentFilter: PaymentFilter,
  workshopOrder: WorkshopOrder,
): AdminRegistration[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filteredRegistrations = registrations.filter((registration) => {
    if (
      paymentFilter !== "ALL" &&
      registration.paymentStatus !== paymentFilter
    ) {
      return false;
    }

    if (normalizedQuery === "") {
      return true;
    }

    return (
      registration.username.toLowerCase().includes(normalizedQuery) ||
      registration.workshopName.toLowerCase().includes(normalizedQuery)
    );
  });

  return [...filteredRegistrations].sort(
    (firstRegistration, secondRegistration) => {
      if (workshopOrder === "ASC") {
        return firstRegistration.workshopName.localeCompare(
          secondRegistration.workshopName,
        );
      }

      return secondRegistration.workshopName.localeCompare(
        firstRegistration.workshopName,
      );
    },
  );
}

 // Calcula el número total de plazas reservadas.
export function calculateReservedPlaces(
  registrations: AdminRegistration[],
): number {
  return registrations.reduce(
    (total, registration) => total + registration.numberOfTickets,
    0,
  );
}

 //Calcula cuántas inscripciones tienen pendiente el pago.

export function countPendingPayments(
  registrations: AdminRegistration[],
): number {
  return registrations.filter(
    (registration) => registration.paymentStatus === "PENDING",
  ).length;
}

export function formatPaymentStatus(paymentStatus: string): string {
  if (paymentStatus === "PENDING") {
    return "Pendiente";
  }

  if (paymentStatus === "PAID") {
    return "Pagado";
  }

  return paymentStatus;
}