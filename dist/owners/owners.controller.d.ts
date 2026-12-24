import { Owner } from './entities/owner.entity';
export declare class OwnersController {
    getAll(): Owner[];
    getById(id: string): Owner;
    create(newOwner: Owner): Owner;
}
