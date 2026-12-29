import type { LoggerService } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { Owner } from './entities/owner.entity';
export declare class OwnersService {
    private readonly ownersRepository;
    private readonly logger;
    constructor(ownersRepository: Repository<Owner>, logger: LoggerService);
    findAll(): Promise<Owner[]>;
    findById(id: number): Promise<Owner>;
    create(dto: CreateOwnerDto): Promise<Owner>;
}
