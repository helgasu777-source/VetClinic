import { PetSpecies } from '../enums/pet-species.enum';

export class Pet {
    id: number;
    name: string;
    species: PetSpecies;
    birthDate: Date;
    ownerId: number;
}
////Task07