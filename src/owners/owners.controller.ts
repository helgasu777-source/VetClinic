import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { OwnersService } from './owners.service';
import { OwnersMapper } from './mappers/owners.mapper';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { OwnerResponseDto } from './dto/owner-response.dto';
import { Owner } from './entities/owner.entity';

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
        if (!owner) {
            throw new NotFoundException(`Владелец с id=${id} не найден`);
        }
        return this.ownersMapper.mapToResponseDto(owner);
    }

    @Post()
    @ApiResponse({ status: 201, type: OwnerResponseDto })
    create(@Body() createOwnerDto: CreateOwnerDto): OwnerResponseDto {
        const owner = new Owner();
        owner.id = 3;
        owner.fullName = createOwnerDto.fullName;
        owner.phone = createOwnerDto.phone;
        owner.email = createOwnerDto.email;
        return this.ownersMapper.mapToResponseDto(owner);
    }
}