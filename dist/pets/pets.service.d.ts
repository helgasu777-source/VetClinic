import { Repository } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { PetSpecies } from './enums/pet-species.enum';
export declare class PetsService {
    private readonly petsRepository;
    constructor(petsRepository: Repository<Pet>);
    findAll(): Promise<Pet[]>;
    findById(id: number): Promise<Pet | null>;
    findBySpecies(species: PetSpecies): Promise<Pet[]>;
    findByOwnerId(ownerId: number): Promise<Pet[]>;
}
