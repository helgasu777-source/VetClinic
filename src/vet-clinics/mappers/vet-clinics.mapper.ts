import { Injectable } from '@nestjs/common';
import { VetClinic } from '../entities/vet-clinic.entity';
import { VetClinicResponseDto } from '../dto/vet-clinic-response.dto';

@Injectable()
export class VetClinicsMapper {
    mapToResponseDto(clinic: VetClinic): VetClinicResponseDto {
        const dto = new VetClinicResponseDto();
        dto.id = clinic.id;
        dto.name = clinic.name;
        dto.address = clinic.address;
        dto.phone = clinic.phone;
        return dto;
    }

    mapToResponseDtoList(clinics: VetClinic[]): VetClinicResponseDto[] {
        return clinics.map((clinic) => this.mapToResponseDto(clinic));
    }
}