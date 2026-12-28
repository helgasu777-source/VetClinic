import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { VetClinicsService } from './vet-clinics.service';
import { VetClinicsMapper } from './mappers/vet-clinics.mapper';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinicResponseDto } from './dto/vet-clinic-response.dto';
import { VetClinic } from './entities/vet-clinic.entity';

@ApiTags('VetClinics (Ветеринарные клиники)')
@Controller('vet-clinics')
export class VetClinicsController {
    constructor(
        private readonly vetClinicsService: VetClinicsService,
        private readonly vetClinicsMapper: VetClinicsMapper,
    ) {}

    @Get()
    @ApiResponse({ status: 200, type: [VetClinicResponseDto] })
    async findAll(): Promise<VetClinicResponseDto[]> {
        const clinics = await this.vetClinicsService.findAll();
        return this.vetClinicsMapper.mapToResponseDtoList(clinics);
    }

    @Get(':id')
    @ApiResponse({ status: 200, type: VetClinicResponseDto })
    async findById(@Param('id', ParseIntPipe) id: number): Promise<VetClinicResponseDto> {
        const clinic = await this.vetClinicsService.findById(id);
        if (!clinic) {
            throw new NotFoundException(`Клиника с id=${id} не найдена`);
        }
        return this.vetClinicsMapper.mapToResponseDto(clinic);
    }

    @Post()
    @ApiResponse({ status: 201, type: VetClinicResponseDto })
    create(@Body() createClinicDto: CreateVetClinicDto): VetClinicResponseDto {
        const clinic = new VetClinic();
        clinic.id = 3;
        clinic.name = createClinicDto.name;
        clinic.address = createClinicDto.address;
        clinic.phone = createClinicDto.phone;
        return this.vetClinicsMapper.mapToResponseDto(clinic);
    }
}