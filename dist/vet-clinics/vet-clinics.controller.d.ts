import { VetClinicsService } from './vet-clinics.service';
import { VetClinicsMapper } from './mappers/vet-clinics.mapper';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinicResponseDto } from './dto/vet-clinic-response.dto';
export declare class VetClinicsController {
    private readonly vetClinicsService;
    private readonly vetClinicsMapper;
    constructor(vetClinicsService: VetClinicsService, vetClinicsMapper: VetClinicsMapper);
    findAll(): Promise<VetClinicResponseDto[]>;
    findById(id: number): Promise<VetClinicResponseDto>;
    create(createClinicDto: CreateVetClinicDto): Promise<VetClinicResponseDto>;
}
