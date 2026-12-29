import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { OwnersService } from './owners.service';
import { OwnersMapper } from './mappers/owners.mapper';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { OwnerResponseDto } from './dto/owner-response.dto';

@ApiTags('Owners (Владельцы)')
@Controller('owners')
export class OwnersController {
    constructor(
        private readonly ownersService: OwnersService,
        private readonly ownersMapper: OwnersMapper,
    ) {}

    @Get()
    @ApiResponse({ status: 200, type: [OwnerResponseDto] })
    async findAll(): Promise<OwnerResponseDto[]> {
        const owners = await this.ownersService.findAll();
        return this.ownersMapper.mapToResponseDtoList(owners);
    }

    @Get(':id')
    @ApiResponse({ status: 200, type: OwnerResponseDto })
    async findById(@Param('id', ParseIntPipe) id: number): Promise<OwnerResponseDto> {
        const owner = await this.ownersService.findById(id);
        return this.ownersMapper.mapToResponseDto(owner);
    }

    @Post()
    @ApiResponse({ status: 201, type: OwnerResponseDto })
    async create(@Body() createOwnerDto: CreateOwnerDto): Promise<OwnerResponseDto> {
        const owner = await this.ownersService.create(createOwnerDto);
        return this.ownersMapper.mapToResponseDto(owner);
    }
}