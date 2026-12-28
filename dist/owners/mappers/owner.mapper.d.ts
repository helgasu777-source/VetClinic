import { Owner } from '../entities/owner.entity';
import { OwnerResponseDto } from '../dto/owner-response.dto';
export declare class OwnersMapper {
    mapToResponseDto(owner: Owner): OwnerResponseDto;
    mapToResponseDtoList(owners: Owner[]): OwnerResponseDto[];
}
