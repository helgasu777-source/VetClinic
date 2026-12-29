import type { LoggerService } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Owner } from '../owners/entities/owner.entity';
import { CreatePetDto } from './dto/create-pet.dto';
import { Pet } from './entities/pet.entity';
export declare class PetsService {
    private readonly petsRepository;
    private readonly ownersRepository;
    private readonly logger;
    constructor(petsRepository: Repository<Pet>, ownersRepository: Repository<Owner>, logger: LoggerService);
    findAll(): Promise<Pet[]>;
    findById(id: number): Promise<Pet>;
    create(dto: CreatePetDto): Promise<Pet>;
}
