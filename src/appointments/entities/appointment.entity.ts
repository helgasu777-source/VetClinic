// @ts-ignore
import { AppointmentStatus } from '../enums/appointment-status.enums';

export class Appointment {
    id: number;
    appointmentDate: Date;
    status: AppointmentStatus;
    notes: string;
    petId: number;
    vetClinicId: number;
}
////Task07