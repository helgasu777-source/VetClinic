import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
export declare class AppointmentsService {
    private readonly appointmentsRepository;
    constructor(appointmentsRepository: Repository<Appointment>);
    findAll(): Promise<Appointment[]>;
    findById(id: number): Promise<Appointment | null>;
    findScheduledAppointments(): Promise<Appointment[]>;
}
