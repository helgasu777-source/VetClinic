import { OwnersService } from './owners.service';
import { OwnersMapper } from './mappers/owners.mapper';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { OwnerResponseDto } from './dto/owner-response.dto';
export declare class OwnersController {
    private readonly ownersService;
    private readonly ownersMapper;
    constructor(ownersService: OwnersService, ownersMapper: OwnersMapper);
    findAll(): Promise<OwnerResponseDto[]>;
    findById(id: number): Promise<OwnerResponseDto>;
    create(createOwnerDto: CreateOwnerDto): Promise<OwnerResponseDto>;
}
