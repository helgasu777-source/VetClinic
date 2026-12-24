// @ts-ignore
import { AppointmentStatus } from '../enums/appointment-status.enum';

export class Appointment {
    id: number;
    appointmentDate: Date;
    status: AppointmentStatus;
    notes: string;
    petId: number;
    vetClinicId: number;
}
////Task07