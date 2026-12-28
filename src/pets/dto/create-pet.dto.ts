import { ApiProperty } from '@nestjs/swagger';
import { PetSpecies } from '../enums/pet-species.enum';

export class CreatePetDto {
    @ApiProperty({ example: 'Барсик', description: 'Кличка питомца' })
    name: string;

    @ApiProperty({ enum: PetSpecies, example: PetSpecies.CAT, description: 'Вид животного' })
    species: PetSpecies;

    @ApiProperty({ example: '2022-05-10', description: 'Дата рождения питомца' })
    birthDate: Date;

    @ApiProperty({ example: 1, description: 'ID владельца' })
    ownerId: number;
}