import { PetsService } from './pets.service';
import { PetsMapper } from './mappers/pets.mapper';
import { CreatePetDto } from './dto/create-pet.dto';
import { PetResponseDto } from './dto/pet-response.dto';
export declare class PetsController {
    private readonly petsService;
    private readonly petsMapper;
    constructor(petsService: PetsService, petsMapper: PetsMapper);
    findAll(): Promise<PetResponseDto[]>;
    findById(id: number): Promise<PetResponseDto>;
    create(createPetDto: CreatePetDto): Promise<PetResponseDto>;
}
