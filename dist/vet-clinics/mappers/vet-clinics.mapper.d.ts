import { VetClinic } from '../entities/vet-clinic.entity';
import { VetClinicResponseDto } from '../dto/vet-clinic-response.dto';
export declare class VetClinicsMapper {
    mapToResponseDto(clinic: VetClinic): VetClinicResponseDto;
    mapToResponseDtoList(clinics: VetClinic[]): VetClinicResponseDto[];
}
