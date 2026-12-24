import { Pet } from './entities/pet.entity';
export declare class PetsController {
    getAll(): Pet[];
    getById(id: string): Pet;
    create(newPet: Pet): Pet;
}
