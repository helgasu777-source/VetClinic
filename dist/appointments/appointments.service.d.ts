import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
export declare class AppointmentsService {
    private readonly appointmentsRepository;
    constructor(appointmentsRepository: Repository<Appointment>);
    findScheduledAppointments(): Promise<Appointment[]>;
}
