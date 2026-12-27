import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Pet } from './entities/pet.entity';
import { PetsService } from './pets.service';

@Controller('pets')
export class PetsController {
    constructor(private readonly petsService: PetsService) {}

    @Get()
    findAll(): Promise<Pet[]> {
        return this.petsService.findAll();
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number): Promise<Pet | null> {
        return this.petsService.findById(id);
    }

    @Post()
    create(@Body() newPet: Pet): Pet {
        return {
            ...newPet,
            id: 3,
        };
    }
}