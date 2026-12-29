import { Repository } from 'typeorm';
import { Owner } from './entities/owner.entity';
import { CreateOwnerDto } from './dto/create-owner.dto';
export declare class OwnersService {
    private readonly ownersRepository;
    constructor(ownersRepository: Repository<Owner>);
    findAll(): Promise<Owner[]>;
    findById(id: number): Promise<Owner>;
    create(dto: CreateOwnerDto): Promise<Owner>;
}
