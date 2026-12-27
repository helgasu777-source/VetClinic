import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Appointment } from './entities/appointment.entity';
import { AppointmentsService } from './appointments.service';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appointmentsService: AppointmentsService) {}

    @Get()
    findAll(): Promise<Appointment[]> {
        return this.appointmentsService.findAll();
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number): Promise<Appointment | null> {
        return this.appointmentsService.findById(id);
    }

    @Post()
    create(@Body() newAppointment: Appointment): Appointment {
        return {
            ...newAppointment,
            id: 3,
        };
    }
}