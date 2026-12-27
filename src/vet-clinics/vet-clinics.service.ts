import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { VetClinic } from './entities/vet-clinic.entity';

@Injectable()
export class VetClinicsService {
    constructor(
        @InjectRepository(VetClinic)
        private readonly vetClinicsRepository: Repository<VetClinic>,
    ) {}

    // Получить список всех клиник из PostgreSQL
    async findAll(): Promise<VetClinic[]> {
        return this.vetClinicsRepository.find();
    }

    // Найти одну клинику по ID
    async findById(id: number): Promise<VetClinic | null> {
        return this.vetClinicsRepository.findOne({ where: { id } });
    }

    // Кастомный метод из ДЗ №09
    async searchByAddress(addressPart: string): Promise<VetClinic[]> {
        return this.vetClinicsRepository.find({
            where: { address: ILike(`%${addressPart}%`) },
        });
    }
}