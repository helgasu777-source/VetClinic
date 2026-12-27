import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Owner } from './entities/owner.entity';

@Injectable()
export class OwnersService {
    constructor(
        @InjectRepository(Owner)
        private readonly ownersRepository: Repository<Owner>,
    ) {}

    // Получить список всех владельцев из PostgreSQL
    async findAll(): Promise<Owner[]> {
        return this.ownersRepository.find();
    }

    // Найти одного владельца по ID
    async findById(id: number): Promise<Owner | null> {
        return this.ownersRepository.findOne({ where: { id } });
    }

    // Кастомный метод из ДЗ №09
    async findByPhone(phone: string): Promise<Owner | null> {
        return this.ownersRepository.findOne({ where: { phone } });
    }
}