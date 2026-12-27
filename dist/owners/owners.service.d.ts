import { Repository } from 'typeorm';
import { Owner } from './entities/owner.entity';
export declare class OwnersService {
    private readonly ownersRepository;
    constructor(ownersRepository: Repository<Owner>);
    findAll(): Promise<Owner[]>;
    findById(id: number): Promise<Owner | null>;
    findByPhone(phone: string): Promise<Owner | null>;
}
