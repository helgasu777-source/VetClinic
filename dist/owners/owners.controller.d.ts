import { Owner } from './entities/owner.entity';
import { OwnersService } from './owners.service';
export declare class OwnersController {
    private readonly ownersService;
    constructor(ownersService: OwnersService);
    findAll(): Promise<Owner[]>;
    findById(id: number): Promise<Owner | null>;
    create(newOwner: Owner): Owner;
}
