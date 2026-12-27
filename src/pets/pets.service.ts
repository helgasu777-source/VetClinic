import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { PetSpecies } from './enums/pet-species.enum';

@Injectable()
export class PetsService {
    constructor(
        @InjectRepository(Pet)
        private readonly petsRepository: Repository<Pet>,
    ) {}

    // Получить список всех питомцев из PostgreSQL
    async findAll(): Promise<Pet[]> {
        return this.petsRepository.find();
    }

    // Найти одного питомца по ID
    async findById(id: number): Promise<Pet | null> {
        return this.petsRepository.findOne({ where: { id } });
    }

    // Кастомные методы из ДЗ №09
    async findBySpecies(species: PetSpecies): Promise<Pet[]> {
        return this.petsRepository.find({ where: { species } });
    }

    async findByOwnerId(ownerId: number): Promise<Pet[]> {
        return this.petsRepository.find({ where: { ownerId } });
    }
}