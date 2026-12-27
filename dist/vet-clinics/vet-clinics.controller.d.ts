import { VetClinic } from './entities/vet-clinic.entity';
import { VetClinicsService } from './vet-clinics.service';
export declare class VetClinicsController {
    private readonly vetClinicsService;
    constructor(vetClinicsService: VetClinicsService);
    findAll(): Promise<VetClinic[]>;
    findById(id: number): Promise<VetClinic | null>;
    create(newClinic: VetClinic): VetClinic;
}
