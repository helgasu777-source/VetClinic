import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Appointment } from './entities/appointment.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';

@Controller('appointments')
export class AppointmentsController {
    @Get()
    getAll(): Appointment[] {
        const app1 = new Appointment();
        app1.id = 1;
        app1.appointmentDate = new Date('2026-12-25T10:00:00');
        app1.status = AppointmentStatus.SCHEDULED;
        app1.notes = 'Плановая ежегодная вакцинация';
        app1.petId = 1;
        app1.vetClinicId = 1;

        const app2 = new Appointment();
        app2.id = 2;
        app2.appointmentDate = new Date('2026-12-25T12:30:00');
        app2.status = AppointmentStatus.COMPLETED;
        app2.notes = 'Осмотр лапы после прогулки';
        app2.petId = 2;
        app2.vetClinicId = 2;

        return [app1, app2];
    }

    @Get(':id')
    getById(@Param('id') id: string): Appointment {
        const appointment = new Appointment();
        appointment.id = Number(id);
        appointment.appointmentDate = new Date('2026-12-25T10:00:00');
        appointment.status = AppointmentStatus.SCHEDULED;
        appointment.notes = 'Плановая ежегодная вакцинация';
        appointment.petId = 1;
        appointment.vetClinicId = 1;
        return appointment;
    }

    @Post()
    create(@Body() newAppointment: Appointment): Appointment {
        newAppointment.id = 3;
        return newAppointment;
    }
}