import { Pet } from '../entities/pet.entity';
import { PetResponseDto } from '../dto/pet-response.dto';
export declare class PetsMapper {
    mapToResponseDto(pet: Pet): PetResponseDto;
    mapToResponseDtoList(pets: Pet[]): PetResponseDto[];
}
