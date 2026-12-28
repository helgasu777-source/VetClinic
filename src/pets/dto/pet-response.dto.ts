import { ApiProperty } from '@nestjs/swagger';
import { PetSpecies } from '../enums/pet-species.enum';

export class PetResponseDto {
    @ApiProperty({ example: 1, description: 'Уникальный идентификатор питомца' })
    id: number;

    @ApiProperty({ example: 'Барсик', description: 'Кличка питомца' })
    name: string;

    @ApiProperty({ enum: PetSpecies, example: PetSpecies.CAT, description: 'Вид животного' })
    species: PetSpecies;

    @ApiProperty({ example: 1, description: 'ID владельца' })
    ownerId: number;
}