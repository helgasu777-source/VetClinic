import { PetSpecies } from '../enums/pet-species.enum';
export declare class PetResponseDto {
    id: number;
    name: string;
    species: PetSpecies;
    ownerId: number;
}
