import { describe, expect, it } from "vitest";
import type {
  AdminRegistration,
  UserRegistration,
} from "../types/registration";
import type { Workshop } from "../types/workshop";
import {
  calculateReservedPlaces,
  countPendingPayments,
  filterAndSortAdminRegistrations,
  filterAndSortWorkshops,
  formatDate,
  formatPaymentStatus,
  getNextRegistration,
} from "./dashboardUtils";

// Datos ficticios de talleres
const workshops: Workshop[] = [
  {
    id: 1,
    name: "Creatividad y emociones",
    description: "Taller creativo presencial.",
    startDate: "2026-06-15",
    hour: "17:00",
    confirmationDeadline: "2026-06-08",
    durationMinutes: 120,
    price: 25,
    minimumParticipants: 4,
    maxCapacity: 15,
    online: false,
    status: "PENDING",
    speakerId: 1,
    speakerName: "Cristina Moreno",
  },
  {
    id: 2,
    name: "Autocuidado en épocas de estudio",
    description: "Sesión online de autocuidado.",
    startDate: "2026-06-22",
    hour: "18:00",
    confirmationDeadline: "2026-06-15",
    durationMinutes: 90,
    price: 15,
    minimumParticipants: 1,
    maxCapacity: 30,
    online: true,
    status: "CONFIRMED",
    speakerId: 2,
    speakerName: "Mónica García",
  },
  {
    id: 3,
    name: "Escritura para conectar contigo",
    description: "Actividad de escritura reflexiva.",
    startDate: "2026-07-03",
    hour: "16:30",
    confirmationDeadline: "2026-06-25",
    durationMinutes: 150,
    price: 32,
    minimumParticipants: 5,
    maxCapacity: 12,
    online: false,
    status: "PENDING",
    speakerId: 1,
    speakerName: "Cristina Moreno",
  },
];

// Inscripciones personales utilizadas para comprobar
// cuál debe mostrarse como próximo taller del usuario.
const userRegistrations: UserRegistration[] = [
  {
    registrationId: 1,
    registrationDate: "2026-05-22",
    status: "CONFIRMED",
    paymentStatus: "PENDING",
    workshopId: 2,
    workshopName: "Autocuidado en épocas de estudio",
    workshopStartDate: "2026-06-22",
    workshopStatus: "CONFIRMED",
  },
  {
    registrationId: 2,
    registrationDate: "2026-05-25",
    status: "CONFIRMED",
    paymentStatus: "PENDING",
    workshopId: 1,
    workshopName: "Creatividad y emociones",
    workshopStartDate: "2026-06-15",
    workshopStatus: "PENDING",
  },
];

// Inscripciones globales utilizadas para comprobar
// filtros y métricas del panel administrador.
const adminRegistrations: AdminRegistration[] = [
  {
    id: 1,
    registrationDate: "2026-05-22",
    numberOfTickets: 1,
    paymentStatus: "PENDING",
    username: "user.studyflow",
    workshopName: "Autocuidado en épocas de estudio",
  },
  {
    id: 2,
    registrationDate: "2026-05-25",
    numberOfTickets: 2,
    paymentStatus: "PAID",
    username: "nuevo.studyflow",
    workshopName: "Creatividad y emociones",
  },
  {
    id: 3,
    registrationDate: "2026-05-25",
    numberOfTickets: 1,
    paymentStatus: "PENDING",
    username: "user.studyflow",
    workshopName: "Escritura para conectar contigo",
  },
];

describe("filterAndSortWorkshops", () => {
  it("busca talleres por nombre sin diferenciar mayúsculas y minúsculas", () => {
    const result = filterAndSortWorkshops(
      workshops,
      "CREATIVIDAD",
      "ALL",
      "ASC",
    );

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Creatividad y emociones");
  });

  it("filtra únicamente los talleres online", () => {
    const result = filterAndSortWorkshops(workshops, "", "ONLINE", "ASC");

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Autocuidado en épocas de estudio");
    expect(result[0].online).toBe(true);
  });

  it("filtra únicamente los talleres presenciales", () => {
    const result = filterAndSortWorkshops(workshops, "", "PRESENTIAL", "ASC");

    expect(result).toHaveLength(2);
    expect(result.every((workshop) => workshop.online === false)).toBe(true);
  });

  it("ordena los talleres desde la fecha más próxima", () => {
    const result = filterAndSortWorkshops(workshops, "", "ALL", "ASC");

    expect(result.map((workshop) => workshop.id)).toEqual([1, 2, 3]);
  });

  it("ordena los talleres desde la fecha más lejana sin modificar la lista original", () => {
    const result = filterAndSortWorkshops(workshops, "", "ALL", "DESC");

    expect(result.map((workshop) => workshop.id)).toEqual([3, 2, 1]);
    expect(workshops.map((workshop) => workshop.id)).toEqual([1, 2, 3]);
  });
});

describe("getNextRegistration", () => {
  it("devuelve el taller futuro más próximo del usuario", () => {
    const result = getNextRegistration(userRegistrations, "2026-06-01");

    expect(result?.workshopName).toBe("Creatividad y emociones");
  });

  it("devuelve undefined cuando no quedan talleres futuros", () => {
    const result = getNextRegistration(userRegistrations, "2026-07-01");

    expect(result).toBeUndefined();
  });
});

describe("filterAndSortAdminRegistrations", () => {
  it("busca inscripciones por nombre de usuario", () => {
    const result = filterAndSortAdminRegistrations(
      adminRegistrations,
      "nuevo.studyflow",
      "ALL",
      "ASC",
    );

    expect(result).toHaveLength(1);
    expect(result[0].workshopName).toBe("Creatividad y emociones");
  });

  it("busca inscripciones por nombre de taller", () => {
    const result = filterAndSortAdminRegistrations(
      adminRegistrations,
      "escritura",
      "ALL",
      "ASC",
    );

    expect(result).toHaveLength(1);
    expect(result[0].username).toBe("user.studyflow");
  });

  it("filtra las inscripciones con pago pendiente", () => {
    const result = filterAndSortAdminRegistrations(
      adminRegistrations,
      "",
      "PENDING",
      "ASC",
    );

    expect(result).toHaveLength(2);
    expect(
      result.every((registration) => registration.paymentStatus === "PENDING"),
    ).toBe(true);
  });

  it("ordena las inscripciones por nombre de taller de Z a A", () => {
    const result = filterAndSortAdminRegistrations(
      adminRegistrations,
      "",
      "ALL",
      "DESC",
    );

    expect(result.map((registration) => registration.workshopName)).toEqual([
      "Escritura para conectar contigo",
      "Creatividad y emociones",
      "Autocuidado en épocas de estudio",
    ]);
  });
});

describe("métricas administrativas", () => {
  it("calcula el total de plazas reservadas", () => {
    const result = calculateReservedPlaces(adminRegistrations);

    expect(result).toBe(4);
  });

  it("cuenta las inscripciones con pago pendiente", () => {
    const result = countPendingPayments(adminRegistrations);

    expect(result).toBe(2);
  });

  it("devuelve cero cuando no existen inscripciones", () => {
    expect(calculateReservedPlaces([])).toBe(0);
    expect(countPendingPayments([])).toBe(0);
  });
});

describe("formato de datos visibles", () => {
  it("convierte una fecha ISO al formato visible de la interfaz", () => {
    expect(formatDate("2026-06-15")).toBe("15/06/2026");
  });

  it("traduce los estados técnicos de pago al español", () => {
    expect(formatPaymentStatus("PENDING")).toBe("Pendiente");
    expect(formatPaymentStatus("PAID")).toBe("Pagado");
  });
});
