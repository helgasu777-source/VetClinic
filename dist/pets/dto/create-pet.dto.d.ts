import { PetSpecies } from '../enums/pet-species.enum';
export declare class CreatePetDto {
    name: string;
    species: PetSpecies;
    birthDate: Date;
    ownerId: number;
}
