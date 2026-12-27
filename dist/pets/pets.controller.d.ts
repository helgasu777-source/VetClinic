import { Pet } from './entities/pet.entity';
import { PetsService } from './pets.service';
export declare class PetsController {
    private readonly petsService;
    constructor(petsService: PetsService);
    findAll(): Promise<Pet[]>;
    findById(id: number): Promise<Pet | null>;
    create(newPet: Pet): Pet;
}
