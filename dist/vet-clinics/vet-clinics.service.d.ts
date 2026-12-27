import { Repository } from 'typeorm';
import { VetClinic } from './entities/vet-clinic.entity';
export declare class VetClinicsService {
    private readonly vetClinicsRepository;
    constructor(vetClinicsRepository: Repository<VetClinic>);
    findAll(): Promise<VetClinic[]>;
    findById(id: number): Promise<VetClinic | null>;
    searchByAddress(addressPart: string): Promise<VetClinic[]>;
}
