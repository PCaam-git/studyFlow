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