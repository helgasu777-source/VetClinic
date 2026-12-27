import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Owner } from './entities/owner.entity';
import { OwnersService } from './owners.service';

@Controller('owners')
export class OwnersController {
    // Внедряем сервис через конструктор (Dependency Injection)
    constructor(private readonly ownersService: OwnersService) {}

    @Get()
    findAll(): Promise<Owner[]> {
        return this.ownersService.findAll();
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number): Promise<Owner | null> {
        return this.ownersService.findById(id);
    }

    @Post()
    create(@Body() newOwner: Owner): Owner {
        return {
            ...newOwner,
            id: 3,
        };
    }
}