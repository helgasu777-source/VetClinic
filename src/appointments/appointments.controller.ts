import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppointmentsService } from './appointments.service';
import { AppointmentsMapper } from './mappers/appointments.mapper';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentResponseDto } from './dto/appointment-response.dto';
import { Appointment } from './entities/appointment.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';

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
        if (!appointment) {
            throw new NotFoundException(`Запись на приём с id=${id} не найдена`);
        }
        return this.appointmentsMapper.mapToResponseDto(appointment);
    }

    @Post()
    @ApiResponse({ status: 201, type: AppointmentResponseDto })
    create(@Body() createAppointmentDto: CreateAppointmentDto): AppointmentResponseDto {
        const appointment = new Appointment();
        appointment.id = 3;
        appointment.appointmentDate = createAppointmentDto.appointmentDate;
        appointment.status = AppointmentStatus.SCHEDULED;
        appointment.notes = createAppointmentDto.notes;
        appointment.petId = createAppointmentDto.petId;
        appointment.vetClinicId = createAppointmentDto.vetClinicId;
        return this.appointmentsMapper.mapToResponseDto(appointment);
    }
}