import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsPositive, IsString, MinLength } from 'class-validator';
import { PetSpecies } from '../enums/pet-species.enum';

export class CreatePetDto {
    @ApiProperty({ example: 'Барсик', description: 'Кличка питомца' })
    @IsString({ message: 'Кличка должна быть строкой' })
    @IsNotEmpty({ message: 'Кличка не может быть пустой' })
    @MinLength(2, { message: 'Кличка должна содержать минимум 2 символа' })
    name: string;

    @ApiProperty({ enum: PetSpecies, example: PetSpecies.CAT, description: 'Вид животного' })
    @IsEnum(PetSpecies, { message: 'Недопустимый вид животного (DOG, CAT, BIRD, RODENT, OTHER)' })
    species: PetSpecies;

    @ApiProperty({ example: '2022-05-10', description: 'Дата рождения питомца' })
    @IsDateString({}, { message: 'Дата рождения должна быть в формате YYYY-MM-DD' })
    birthDate: Date;

    @ApiProperty({ example: 1, description: 'ID владельца' })
    @IsInt({ message: 'ID владельца должен быть целым числом' })
    @IsPositive({ message: 'ID владельца должен быть положительным числом' })
    ownerId: number;
}