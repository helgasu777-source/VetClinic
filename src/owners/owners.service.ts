import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Owner } from './entities/owner.entity';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { OwnerNotFoundException } from './exceptions/owner-not-found.exception';
import { OwnerAlreadyExistsException } from './exceptions/owner-already-exists.exception';

@Injectable()
export class OwnersService {
    constructor(
        @InjectRepository(Owner)
        private readonly ownersRepository: Repository<Owner>,
    ) {}

    async findAll(): Promise<Owner[]> {
        return this.ownersRepository.find();
    }

    async findById(id: number): Promise<Owner> {
        const owner = await this.ownersRepository.findOne({ where: { id } });
        if (!owner) {
            throw new OwnerNotFoundException(id);
        }
        return owner;
    }

    async create(dto: CreateOwnerDto): Promise<Owner> {
        const existingOwner = await this.ownersRepository.findOne({ where: { phone: dto.phone } });
        if (existingOwner) {
            throw new OwnerAlreadyExistsException(dto.phone);
        }

        const owner = this.ownersRepository.create(dto);
        return this.ownersRepository.save(owner);
    }
}