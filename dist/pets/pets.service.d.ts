import { Repository } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { CreatePetDto } from './dto/create-pet.dto';
import { Owner } from '../owners/entities/owner.entity';
export declare class PetsService {
    private readonly petsRepository;
    private readonly ownersRepository;
    constructor(petsRepository: Repository<Pet>, ownersRepository: Repository<Owner>);
    findAll(): Promise<Pet[]>;
    findById(id: number): Promise<Pet>;
    create(dto: CreatePetDto): Promise<Pet>;
}
