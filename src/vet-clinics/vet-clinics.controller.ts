import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { VetClinicsService } from './vet-clinics.service';
import { VetClinicsMapper } from './mappers/vet-clinics.mapper';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinicResponseDto } from './dto/vet-clinic-response.dto';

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
        return this.vetClinicsMapper.mapToResponseDto(clinic);
    }

    @Post()
    @ApiResponse({ status: 201, type: VetClinicResponseDto })
    async create(@Body() createClinicDto: CreateVetClinicDto): Promise<VetClinicResponseDto> {
        const clinic = await this.vetClinicsService.create(createClinicDto);
        return this.vetClinicsMapper.mapToResponseDto(clinic);
    }
}