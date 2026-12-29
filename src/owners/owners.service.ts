
import { InjectRepository } from '@nestjs/typeorm';
import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Repository } from 'typeorm';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { Owner } from './entities/owner.entity';
import { OwnerAlreadyExistsException } from './exceptions/owner-already-exists.exception';
import { OwnerNotFoundException } from './exceptions/owner-not-found.exception';

@Injectable()
export class OwnersService {
    constructor(
        @InjectRepository(Owner)
        private readonly ownersRepository: Repository<Owner>,
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    async findAll(): Promise<Owner[]> {
        this.logger.debug?.('Fetching all pet owners from database', OwnersService.name);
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
            this.logger.warn(
                `Attempt to register duplicate owner with existing phone (existing ownerId=${existingOwner.id})`,
                OwnersService.name,
            );
            throw new OwnerAlreadyExistsException(dto.phone);
        }

        const owner = this.ownersRepository.create(dto);
        const savedOwner = await this.ownersRepository.save(owner);

        // Не логируем телефон и email (персональные данные), фиксируем только ID и факт события
        this.logger.log(`Owner ${savedOwner.id} was registered`, OwnersService.name);
        return savedOwner;
    }
}