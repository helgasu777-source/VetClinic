import { Injectable } from '@nestjs/common';
import { Owner } from '../entities/owner.entity';
import { OwnerResponseDto } from '../dto/owner-response.dto';

@Injectable()
export class OwnersMapper {
    mapToResponseDto(owner: Owner): OwnerResponseDto {
        const dto = new OwnerResponseDto();
        dto.id = owner.id;
        dto.fullName = owner.fullName;
        dto.phone = owner.phone;
        return dto;
    }

    mapToResponseDtoList(owners: Owner[]): OwnerResponseDto[] {
        return owners.map((owner) => this.mapToResponseDto(owner));
    }
}