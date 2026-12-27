import { Appointment } from './entities/appointment.entity';
import { AppointmentsService } from './appointments.service';
export declare class AppointmentsController {
    private readonly appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    findAll(): Promise<Appointment[]>;
    findById(id: number): Promise<Appointment | null>;
    create(newAppointment: Appointment): Appointment;
}
