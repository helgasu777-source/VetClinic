import { PetSpecies } from '../enums/pet-species.enum';
export declare class Pet {
    id: number;
    name: string;
    species: PetSpecies;
    birthDate: Date;
    ownerId: number;
}
