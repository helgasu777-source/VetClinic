import { Appointment } from './entities/appointment.entity';
export declare class AppointmentsController {
    getAll(): Appointment[];
    getById(id: string): Appointment;
    create(newAppointment: Appointment): Appointment;
}
