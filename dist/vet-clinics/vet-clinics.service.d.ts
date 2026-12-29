import { Repository } from 'typeorm';
import { VetClinic } from './entities/vet-clinic.entity';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
export declare class VetClinicsService {
    private readonly vetClinicsRepository;
    constructor(vetClinicsRepository: Repository<VetClinic>);
    findAll(): Promise<VetClinic[]>;
    findById(id: number): Promise<VetClinic>;
    create(dto: CreateVetClinicDto): Promise<VetClinic>;
}
