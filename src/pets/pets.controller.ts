import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { PetsService } from './pets.service';
import { PetsMapper } from './mappers/pets.mapper';
import { CreatePetDto } from './dto/create-pet.dto';
import { PetResponseDto } from './dto/pet-response.dto';
import { Pet } from './entities/pet.entity';

@ApiTags('Pets (Питомцы)')
@Controller('pets')
export class PetsController {
    constructor(
        private readonly petsService: PetsService,
        private readonly petsMapper: PetsMapper,
    ) {}

    @Get()
    @ApiResponse({ status: 200, type: [PetResponseDto] })
    async findAll(): Promise<PetResponseDto[]> {
        const pets = await this.petsService.findAll();
        return this.petsMapper.mapToResponseDtoList(pets);
    }

    @Get(':id')
    @ApiResponse({ status: 200, type: PetResponseDto })
    async findById(@Param('id', ParseIntPipe) id: number): Promise<PetResponseDto> {
        const pet = await this.petsService.findById(id);
        if (!pet) {
            throw new NotFoundException(`Питомец с id=${id} не найден`);
        }
        return this.petsMapper.mapToResponseDto(pet);
    }

    @Post()
    @ApiResponse({ status: 201, type: PetResponseDto })
    create(@Body() createPetDto: CreatePetDto): PetResponseDto {
        const pet = new Pet();
        pet.id = 3;
        pet.name = createPetDto.name;
        pet.species = createPetDto.species;
        pet.birthDate = createPetDto.birthDate;
        pet.ownerId = createPetDto.ownerId;
        return this.petsMapper.mapToResponseDto(pet);
    }
}