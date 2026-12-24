import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Pet } from './entities/pet.entity';
import { PetSpecies } from './enums/pet-species.enum';

@Controller('pets')
export class PetsController {
    @Get()
    getAll(): Pet[] {
        const pet1 = new Pet();
        pet1.id = 1;
        pet1.name = 'Барсик';
        pet1.species = PetSpecies.CAT;
        pet1.birthDate = new Date('2022-05-10');
        pet1.ownerId = 1;

        const pet2 = new Pet();
        pet2.id = 2;
        pet2.name = 'Рекс';
        pet2.species = PetSpecies.DOG;
        pet2.birthDate = new Date('2021-08-20');
        pet2.ownerId = 2;

        return [pet1, pet2];
    }

    @Get(':id')
    getById(@Param('id') id: string): Pet {
        const pet = new Pet();
        pet.id = Number(id);
        pet.name = 'Барсик';
        pet.species = PetSpecies.CAT;
        pet.birthDate = new Date('2022-05-10');
        pet.ownerId = 1;
        return pet;
    }

    @Post()
    create(@Body() newPet: Pet): Pet {
        newPet.id = 3;
        return newPet;
    }
}