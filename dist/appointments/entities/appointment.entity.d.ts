import { AppointmentStatus } from '../enums/appointment-status.enum';
export declare class Appointment {
    id: number;
    appointmentDate: Date;
    status: AppointmentStatus;
    notes: string;
    petId: number;
    vetClinicId: number;
}
