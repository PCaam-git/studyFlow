// Datos de workshopOutDto en el backend
export interface Workshop {
    id: number;
    name: string;
    description: string;
    startDate: string;
    hour: string;
    confirmationDeadline: string;
    durationMinutes: number;
    price: number;
    minimumParticipants: number;
    maxCapacity: number;
    isOnline: boolean;
    status: string;
    speakerId: number;
    speakerName: string;
}