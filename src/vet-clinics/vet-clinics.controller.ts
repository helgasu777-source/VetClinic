import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { VetClinic } from './entities/vet-clinic.entity';
import { VetClinicsService } from './vet-clinics.service';

@Controller('vet-clinics')
export class VetClinicsController {
    constructor(private readonly vetClinicsService: VetClinicsService) {}

    @Get()
    findAll(): Promise<VetClinic[]> {
        return this.vetClinicsService.findAll();
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number): Promise<VetClinic | null> {
        return this.vetClinicsService.findById(id);
    }

    @Post()
    create(@Body() newClinic: VetClinic): VetClinic {
        return {
            ...newClinic,
            id: 3,
        };
    }
}