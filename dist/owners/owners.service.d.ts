import { Repository } from 'typeorm';
import { Owner } from './entities/owner.entity';
export declare class OwnersService {
    private readonly ownersRepository;
    constructor(ownersRepository: Repository<Owner>);
    findByPhone(phone: string): Promise<Owner | null>;
}
