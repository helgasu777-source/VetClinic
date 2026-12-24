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

    async findByPhone(phone: string): Promise<Owner | null> {
        return this.ownersRepository.findOne({ where: { phone } });
    }
}