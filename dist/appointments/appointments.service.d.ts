import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Pet } from '../pets/entities/pet.entity';
import { VetClinic } from '../vet-clinics/entities/vet-clinic.entity';
export declare class AppointmentsService {
    private readonly appointmentsRepository;
    private readonly petsRepository;
    private readonly vetClinicsRepository;
    constructor(appointmentsRepository: Repository<Appointment>, petsRepository: Repository<Pet>, vetClinicsRepository: Repository<VetClinic>);
    findAll(): Promise<Appointment[]>;
    findById(id: number): Promise<Appointment>;
    create(dto: CreateAppointmentDto): Promise<Appointment>;
}
