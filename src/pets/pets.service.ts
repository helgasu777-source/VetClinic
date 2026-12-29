import { InjectRepository } from '@nestjs/typeorm';
import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Repository } from 'typeorm';
import { Owner } from '../owners/entities/owner.entity';
import { OwnerNotFoundException } from '../owners/exceptions/owner-not-found.exception';
import { CreatePetDto } from './dto/create-pet.dto';
import { Pet } from './entities/pet.entity';
import { PetBirthDateInFutureException } from './exceptions/pet-birth-date-in-future.exception';
import { PetNotFoundException } from './exceptions/pet-not-found.exception';

@Injectable()
export class PetsService {
    constructor(
        @InjectRepository(Pet)
        private readonly petsRepository: Repository<Pet>,
        @InjectRepository(Owner)
        private readonly ownersRepository: Repository<Owner>,
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    async findAll(): Promise<Pet[]> {
        this.logger.debug?.('Fetching all pets from database', PetsService.name);
        return this.petsRepository.find();
    }

    async findById(id: number): Promise<Pet> {
        const pet = await this.petsRepository.findOne({ where: { id } });
        if (!pet) {
            throw new PetNotFoundException(id);
        }
        return pet;
    }

    async create(dto: CreatePetDto): Promise<Pet> {
        if (new Date(dto.birthDate) > new Date()) {
            this.logger.warn(`Invalid birthDate provided for new pet`, PetsService.name);
            throw new PetBirthDateInFutureException();
        }

        const owner = await this.ownersRepository.findOne({ where: { id: dto.ownerId } });
        if (!owner) {
            throw new OwnerNotFoundException(dto.ownerId);
        }

        const pet = this.petsRepository.create(dto);
        const savedPet = await this.petsRepository.save(pet);

        this.logger.log(
            `Pet ${savedPet.id} (${savedPet.species}) was registered for owner ${savedPet.ownerId}`,
            PetsService.name,
        );
        return savedPet;
    }
}