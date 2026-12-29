import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppointmentsService } from './appointments.service';
import { AppointmentsMapper } from './mappers/appointments.mapper';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentResponseDto } from './dto/appointment-response.dto';

@ApiTags('Appointments (Записи на приём)')
@Controller('appointments')
export class AppointmentsController {
    constructor(
        private readonly appointmentsService: AppointmentsService,
        private readonly appointmentsMapper: AppointmentsMapper,
    ) {}

    @Get()
    @ApiResponse({ status: 200, type: [AppointmentResponseDto] })
    async findAll(): Promise<AppointmentResponseDto[]> {
        const appointments = await this.appointmentsService.findAll();
        return this.appointmentsMapper.mapToResponseDtoList(appointments);
    }

    @Get(':id')
    @ApiResponse({ status: 200, type: AppointmentResponseDto })
    async findById(@Param('id', ParseIntPipe) id: number): Promise<AppointmentResponseDto> {
        const appointment = await this.appointmentsService.findById(id);
        return this.appointmentsMapper.mapToResponseDto(appointment);
    }

    @Post()
    @ApiResponse({ status: 201, type: AppointmentResponseDto })
    async create(@Body() createAppointmentDto: CreateAppointmentDto): Promise<AppointmentResponseDto> {
        const appointment = await this.appointmentsService.create(createAppointmentDto);
        return this.appointmentsMapper.mapToResponseDto(appointment);
    }
}