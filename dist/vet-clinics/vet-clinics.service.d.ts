import type { LoggerService } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinic } from './entities/vet-clinic.entity';
export declare class VetClinicsService {
    private readonly vetClinicsRepository;
    private readonly logger;
    constructor(vetClinicsRepository: Repository<VetClinic>, logger: LoggerService);
    findAll(): Promise<VetClinic[]>;
    findById(id: number): Promise<VetClinic>;
    create(dto: CreateVetClinicDto): Promise<VetClinic>;
}
