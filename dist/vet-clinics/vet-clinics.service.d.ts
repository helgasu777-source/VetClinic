import { Repository } from 'typeorm';
import { VetClinic } from './entities/vet-clinic.entity';
declare class VetClinicsService {
    private readonly vetClinicsRepository;
    constructor(vetClinicsRepository: Repository<VetClinic>);
    searchByAddress(addressPart: string): Promise<VetClinic[]>;
}
export default VetClinicsService;
