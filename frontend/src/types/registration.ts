// Datos de UserRegistrationOutDto en el backend
export interface UserRegistration {
    registrationId: number;
    registrationDate: string;
    status: string;
    paymentStatus: string;
    workshopId: number;
    workshopName: string;
    workshopStartDate: string;
    workshopStatus: string;
}

// Datos necesarios para crear una inscripción a un taller.
// Cada inscripción se realizará siempre para una única plaza
export interface RegistrationRequest {
  numberOfTickets: number;
  userId: number;
  workshopId: number;
  paymentStatus: string;
}