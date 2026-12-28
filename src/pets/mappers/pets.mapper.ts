import { Injectable } from '@nestjs/common';
import { Pet } from '../entities/pet.entity';
import { PetResponseDto } from '../dto/pet-response.dto';

@Injectable()
export class PetsMapper {
    mapToResponseDto(pet: Pet): PetResponseDto {
        const dto = new PetResponseDto();
        dto.id = pet.id;
        dto.name = pet.name;
        dto.species = pet.species;
        dto.ownerId = pet.ownerId;
        return dto;
    }

    mapToResponseDtoList(pets: Pet[]): PetResponseDto[] {
        return pets.map((pet) => this.mapToResponseDto(pet));
    }
}