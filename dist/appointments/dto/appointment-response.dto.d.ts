import { AppointmentStatus } from '../enums/appointment-status.enum';
export declare class AppointmentResponseDto {
    id: number;
    appointmentDate: Date;
    status: AppointmentStatus;
    notes: string;
    petId: number;
    vetClinicId: number;
}
