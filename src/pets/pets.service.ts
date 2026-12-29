import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { CreatePetDto } from './dto/create-pet.dto';
import { PetNotFoundException } from './exceptions/pet-not-found.exception';
import { PetBirthDateInFutureException } from './exceptions/pet-birth-date-in-future.exception';
import { OwnerNotFoundException } from '../owners/exceptions/owner-not-found.exception';
import { Owner } from '../owners/entities/owner.entity';

@Injectable()
export class PetsService {
    constructor(
        @InjectRepository(Pet)
        private readonly petsRepository: Repository<Pet>,
        @InjectRepository(Owner)
        private readonly ownersRepository: Repository<Owner>,
    ) {}

    async findAll(): Promise<Pet[]> {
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
            throw new PetBirthDateInFutureException();
        }

        const owner = await this.ownersRepository.findOne({ where: { id: dto.ownerId } });
        if (!owner) {
            throw new OwnerNotFoundException(dto.ownerId);
        }

        const pet = this.petsRepository.create(dto);
        return this.petsRepository.save(pet);
    }
}