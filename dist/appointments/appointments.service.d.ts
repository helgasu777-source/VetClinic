import type { LoggerService } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Pet } from '../pets/entities/pet.entity';
import { VetClinic } from '../vet-clinics/entities/vet-clinic.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Appointment } from './entities/appointment.entity';
export declare class AppointmentsService {
    private readonly appointmentsRepository;
    private readonly petsRepository;
    private readonly vetClinicsRepository;
    private readonly logger;
    constructor(appointmentsRepository: Repository<Appointment>, petsRepository: Repository<Pet>, vetClinicsRepository: Repository<VetClinic>, logger: LoggerService);
    findAll(): Promise<Appointment[]>;
    findById(id: number): Promise<Appointment>;
    create(dto: CreateAppointmentDto): Promise<Appointment>;
}
