import { VetClinic } from './entities/vet-clinic.entity';
export declare class VetClinicsController {
    getAll(): VetClinic[];
    getById(id: string): VetClinic;
    create(newClinic: VetClinic): VetClinic;
}
